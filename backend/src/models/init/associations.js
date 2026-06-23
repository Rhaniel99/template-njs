// import {
//     Aparencia, Header, Footer, CorpoSuperior, CorpoInferior,
//     Sistema, Categoria, Tag, AcessoSistema
// } from './models.js';

// --- Associações de Aparência (1:1) ---
// Aparencia.hasOne(Header, { foreignKey: 'aparencia_id', as: 'header' });
// Header.belongsTo(Aparencia, { foreignKey: 'aparencia_id', as: 'aparencia' });

// Aparencia.hasOne(Footer, { foreignKey: 'aparencia_id', as: 'footer' });
// Footer.belongsTo(Aparencia, { foreignKey: 'aparencia_id', as: 'aparencia' });

// Aparencia.hasOne(CorpoSuperior, { foreignKey: 'aparencia_id', as: 'corpoSuperior' });
// CorpoSuperior.belongsTo(Aparencia, { foreignKey: 'aparencia_id', as: 'aparencia' });

// Aparencia.hasOne(CorpoInferior, { foreignKey: 'aparencia_id', as: 'corpoInferior' });
// CorpoInferior.belongsTo(Aparencia, { foreignKey: 'aparencia_id', as: 'aparencia' });

// --- Associações de Sistemas ---

// 1. Relacionamento: Sistema pertence a uma Categoria (N:1)
// Categoria.hasMany(Sistema, { foreignKey: 'categoria_id', as: 'sistemas' });
// Sistema.belongsTo(Categoria, { foreignKey: 'categoria_id', as: 'categoria' });

// 2. Relacionamento: Sistema tem muitas Tags, Tag tem muitos Sistemas (N:M)
// Sistema.belongsToMany(Tag, {
//     through: 'sistemas_tags',
//     foreignKey: 'sistema_id',
//     otherKey: 'tag_id',
//     as: 'tags',
//     timestamps: false
// });

// Tag.belongsToMany(Sistema, {
//     through: 'sistemas_tags',
//     foreignKey: 'tag_id',
//     otherKey: 'sistema_id',
//     as: 'sistemas',
//     timestamps: false
// });

// Sistema.hasMany(AcessoSistema, { foreignKey: 'sistema_id', as: 'acessos' });
// AcessoSistema.belongsTo(Sistema, { foreignKey: 'sistema_id', as: 'sistema' });