import { Usuario } from '#models';

export async function buscarPorEmail(email) {
  return Usuario.findOne({
    where: {
      email,
      ativo: true,
    },
  });
}

export async function buscarPorId(id_usuario) {
  return Usuario.findByPk(id_usuario, {
    attributes: ['id_usuario', 'nome', 'email', 'ativo'] 
  });
}