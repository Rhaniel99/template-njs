import { Usuario } from '#models';
import { Op } from 'sequelize';

export async function listar(filtros = {}, filtroAtivo = null, limit = null, offset = null) {
  const { busca } = filtros;
  const whereClause = {};

  if (filtroAtivo !== null) {
    whereClause.ativo = filtroAtivo;
  }

  if (busca) {
    whereClause[Op.or] = [
      { nome: { [Op.iLike]: `%${busca}%` } },
      { email: { [Op.iLike]: `%${busca}%` } }
    ];
  }

  return Usuario.findAndCountAll({
    where: whereClause,
    attributes: { exclude: ['senha'] },
    order: [['nome', 'ASC']],
    limit,
    offset
  });
}

export async function buscarPorId(id) {
  return Usuario.findByPk(id, {
    attributes: { exclude: ['senha'] }
  });
}

export async function buscarPorEmail(email, incluirSenha = false) {
  const options = {};
  if (!incluirSenha) {
    options.attributes = { exclude: ['senha'] };
  }
  return Usuario.findOne({ where: { email }, ...options });
}

export async function criar(dados) {
  const usuario = await Usuario.create(dados);
  const json = usuario.toJSON();
  delete json.senha;
  return json;
}

export async function atualizar(id, dados) {
  const usuario = await Usuario.findByPk(id);
  if (!usuario) return null;

  await usuario.update(dados);
  const json = usuario.toJSON();
  delete json.senha;
  return json;
}

export async function excluir(id) {
  const usuario = await Usuario.findByPk(id);
  if (!usuario) return false;

  await usuario.destroy();
  return true;
}