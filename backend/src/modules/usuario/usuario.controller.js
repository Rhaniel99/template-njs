import * as service from './usuario.service.js';
import { asyncHandler } from '#lib/errors';

export const listar = asyncHandler(async (req, res) => {
  const { ativo, page, per_page, search } = req.query;

  let filtroAtivo = null;
  if (ativo === 'true') filtroAtivo = true;
  if (ativo === 'false') filtroAtivo = false;

  const p = parseInt(page, 10) || 1;
  const pp = parseInt(per_page, 10) || 10;

  const result = await service.listarUsuarios({ busca: search }, filtroAtivo, p, pp);
  return res.json(result);
});

export const obter = asyncHandler(async (req, res) => {
  const result = await service.obterUsuario(req.params.id);
  return res.json(result);
});

export const criar = asyncHandler(async (req, res) => {
  const result = await service.criarUsuario(req.body);
  return res.status(201).json(result);
});

export const atualizar = asyncHandler(async (req, res) => {
  const result = await service.atualizarUsuario(req.params.id, req.body);
  return res.json(result);
});

export const excluir = asyncHandler(async (req, res) => {
  const result = await service.excluirUsuario(req.params.id);
  return res.json(result);
});