import { DataTypes } from 'sequelize';

export default function UsuarioFactory(sequelize) {
    return sequelize.define(
        'Usuario',
        {
            id_usuario: {
                type: DataTypes.UUID,
                primaryKey: true,
                defaultValue: DataTypes.UUIDV4,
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
        },
        {
            tableName: 'usuarios',
            freezeTableName: true,
            timestamps: false,
        }
    );
}