import { DataTypes } from 'sequelize';

export async function up(queryInterface) {
  // Ativa a extensão de UUID no PostgreSQL (boa prática)
  await queryInterface.sequelize.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp";');

  await queryInterface.createTable('usuarios', {
    id_usuario: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: queryInterface.sequelize.literal('uuid_generate_v4()'),
    },
    nome: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
    },
    senha: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    ativo: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: true,
    },
    dt_criacao: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    dt_atualizacao: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('usuarios');
  // Opcional: remover a extensão se não for mais usada por nenhuma tabela
  // await queryInterface.sequelize.query('DROP EXTENSION IF EXISTS "uuid-ossp";');
}