import sequelize from '#database/sequelize';

import UsuarioFactory from '#entities/Usuario';
// import CategoriaFactory from '#entities/Categoria';
// import TagFactory from '#entities/Tag';
// import AparenciaFactory from '#entities/Aparencia';
// import HeaderFactory from '#entities/Header';
// import FooterFactory from '#entities/Footer';
// import CorpoSuperiorFactory from '#entities/CorpoSuperior';
// import CorpoInferiorFactory from '#entities/CorpoInferior';
// import SistemaFactory from '#entities/Sistema';
// import AcessoSistemaFactory from '#entities/AcessoSistema';

export const Usuario = UsuarioFactory(sequelize);
// export const Categoria = CategoriaFactory(sequelize);
// export const Tag = TagFactory(sequelize);
// export const Aparencia = AparenciaFactory(sequelize);
// export const Header = HeaderFactory(sequelize);
// export const Footer = FooterFactory(sequelize);
// export const CorpoSuperior = CorpoSuperiorFactory(sequelize);
// export const CorpoInferior = CorpoInferiorFactory(sequelize);
// export const Sistema = SistemaFactory(sequelize);
// export const AcessoSistema = AcessoSistemaFactory(sequelize);

export { sequelize };