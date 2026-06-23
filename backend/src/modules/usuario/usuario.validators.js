import { httpError } from '#lib/errors';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const uuidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/i;

export function validarUsuario(req, res, next) {
  const { nome, email, senha, ativo } = req.body;

  if (req.method === 'POST') {
    if (!nome || typeof nome !== 'string' || nome.trim().length === 0) {
      return next(httpError(400, 'O nome é obrigatório.'));
    }
    if (!email || !emailRegex.test(email)) {
      return next(httpError(400, 'Um e-mail válido é obrigatório.'));
    }
    if (!senha || typeof senha !== 'string' || senha.length < 6) {
      return next(httpError(400, 'A senha é obrigatória e deve conter no mínimo 6 caracteres.'));
    }
  }

  if (nome !== undefined) {
    if (typeof nome !== 'string' || nome.trim().length === 0) {
      return next(httpError(400, 'O nome não pode ser vazio.'));
    }
    if (nome.length > 150) {
      return next(httpError(400, 'O nome não pode exceder 150 caracteres.'));
    }
  }

  if (email !== undefined && !emailRegex.test(email)) {
    return next(httpError(400, 'O formato do e-mail informado é inválido.'));
  }

  if (senha !== undefined) {
    if (typeof senha !== 'string' || senha.length < 6) {
      return next(httpError(400, 'A nova senha deve conter no mínimo 6 caracteres.'));
    }
  }

  if (ativo !== undefined && typeof ativo !== 'boolean') {
    return next(httpError(400, 'O campo ativo deve ser um valor booleano.'));
  }

  next();
}

export function validarId(req, res, next) {
  if (!uuidRegex.test(req.params.id)) {
    return next(httpError(400, 'O ID fornecido não é um UUID válido.'));
  }
  next();
}