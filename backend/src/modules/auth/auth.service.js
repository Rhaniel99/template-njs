import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { httpError } from '#lib/errors';
import * as repository from './auth.repository.js';
import { getRedisClient } from '#core/loaders/redis';
import { redisConfig } from '#config/redis';
import crypto from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET;

export async function login({ email, senha }) {
  const usuario = await repository.buscarPorEmail(email);

  if (!usuario) {
    throw httpError(401, 'Email ou senha inválidos');
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha);

  if (!senhaValida) {
    throw httpError(401, 'Email ou senha inválidos');
  }

  // Gera um ID de sessão aleatório e opaco (não carrega dados sensíveis no cookie)
  const sessionId = crypto.randomUUID();

  // O JWT continua sendo gerado — agora fica armazenado no Redis, nunca exposto
  const token = jwt.sign(
    { id_usuario: usuario.id_usuario, email: usuario.email },
    JWT_SECRET,
    { expiresIn: '8h' }
  );

  // Persiste a sessão no Redis com TTL de 8h
  const redis = getRedisClient();
  const chave = `${redisConfig.sessionPrefix}${sessionId}`;
  await redis.set(chave, token, 'EX', redisConfig.sessionTTL);

  return {
    sessionId,
    usuario: {
      id_usuario: usuario.id_usuario,
      nome: usuario.nome,
      email: usuario.email,
    },
  };
}

export async function logout(sessionId) {
  if (!sessionId) return;

  // Remove a sessão do Redis imediatamente — invalidação real, não baseada em expiração
  const redis = getRedisClient();
  const chave = `${redisConfig.sessionPrefix}${sessionId}`;
  await redis.del(chave);
}

export async function me(id_usuario) {
  const usuario = await repository.buscarPorId(id_usuario);

  if (!usuario) {
    throw httpError(401, 'Usuário não encontrado');
  }

  if (!usuario.ativo) {
    throw httpError(403, 'Usuário inativo. Contate o administrador.');
  }

  return {
    success: true,
    usuario: {
      id_usuario: usuario.id_usuario,
      nome: usuario.nome,
      email: usuario.email,
    },
  };
}