import pool from "./conexao";

export default async function retornar_notas() {
    const conexao = await pool.getConnection();

    const notas_dados = await conexao.query(`SELECT n.id, s.id_original, n.nome, n.telefone, s.descricao, s.valor FROM nota n JOIN servico s ON s.nota_id = n.id`);

    const exibir_notas_dados = notas_dados[0];

    conexao.release();

    return exibir_notas_dados;
};