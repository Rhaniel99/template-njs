import { httpError } from '#lib/errors';

// Regex simples para validar formato de email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(req, res, next) {
  let { email, senha } = req.body;

  // 1. Verifica se existem
  if (!email || !senha) {
    return next(httpError(400, 'Email e senha são obrigatórios.'));
  }

  // 2. Verifica o tipo de dado (previne injeção de objetos/arrays)
  if (typeof email !== 'string' || typeof senha !== 'string') {
    return next(httpError(400, 'Formato de dados inválido.'));
  }

  // 3. Sanitização do Email (remove espaços antes/depois e joga para minúsculo)
  email = email.trim().toLowerCase();
  
  // Atualiza o req.body para que o Service receba a versão sanitizada
  req.body.email = email;

  // 4. Validação do formato do email
  if (!emailRegex.test(email)) {
    return next(httpError(400, 'Formato de email inválido.'));
  }

  // A senha não validamos tamanho/complexidade no login. 
  // Se for curta demais ou errada, o bcrypt.compare simplesmente vai falhar lá no Service.

  next();
}