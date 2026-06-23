/**
 * Calcula o offset para a query do Sequelize
 * @param {number} page - Página atual
 * @param {number} perPage - Itens por página
 * @returns {number} Offset calculado
 */
export const getOffset = (page, perPage) => (page - 1) * perPage;

/**
 * Formata o resultado do findAndCountAll no padrão esperado pelo DataGrid do Front-end
 * @param {Object} result - Objeto retornado pelo Sequelize { count, rows }
 * @param {number} page - Página atual
 * @param {number} perPage - Itens por página
 * @returns {Object} Objeto padronizado com status, data e meta
 */
export function formatarPaginacao(result, page, perPage) {
  const { count, rows } = result;
  const last_page = Math.ceil(count / perPage);

  return {
    status: true,
    data: rows,
    meta: {
      total: count,
      per_page: perPage,
      current_page: page,
      last_page: last_page === 0 ? 1 : last_page
    }
  };
}