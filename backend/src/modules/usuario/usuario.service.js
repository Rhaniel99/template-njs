import * as repository from './usuario.repository.js';
import bcrypt from 'bcrypt';
import { httpError } from '#lib/errors';
import { getOffset, formatarPaginacao } from '#lib/helpers/pagination';

export async function listarUsuarios(filtros = {}, filtroAtivo = null, page = 1, perPage = 10) {
  const offset = getOffset(page, perPage);
  const result = await repository.listar(filtros, filtroAtivo, perPage, offset);
  return formatarPaginacao(result, page, perPage);
}

export async function obterUsuario(id) {
  const usuario = await repository.buscarPorId(id);
  if (!usuario) throw httpError(404, 'Usuário não encontrado.');
  return { status: true, data: usuario };
}

export async function criarUsuario(dados) {
  const existe = await repository.buscarPorEmail(dados.email);
  if (existe) throw httpError(409, 'O e-mail informado já está cadastrado.');

  const senhaHash = await bcrypt.hash(dados.senha, 10);
  const novoUsuario = await repository.criar({
    ...dados,
    senha: senhaHash
  });

  return { status: true, data: novoUsuario };
}

export async function atualizarUsuario(id, dados) {
  const usuario = await repository.buscarPorId(id);
  if (!usuario) throw httpError(404, 'Usuário não encontrado.');

  if (dados.email && dados.email !== usuario.email) {
    const existe = await repository.buscarPorEmail(dados.email);
    if (existe && existe.id_usuario !== id) {
      throw httpError(409, 'O e-mail informado já está em uso por outro usuário.');
    }
  }

  if (dados.senha) {
    dados.senha = await bcrypt.hash(dados.senha, 10);
  } else {
    delete dados.senha;
  }

  const usuarioAtualizado = await repository.atualizar(id, dados);
  return { status: true, data: usuarioAtualizado };
}

export async function excluirUsuario(id) {
  const excluido = await repository.excluir(id);
  if (!excluido) throw httpError(404, 'Usuário não encontrado.');
  return { status: true, message: 'Usuário removido com sucesso.' };
}