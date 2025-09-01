import pool from "./conexao";

export default async function retornar_notas_nome(nome:string) {
    const conexao = await pool.getConnection();

    const notas_dados_nome = await conexao.query(`SELECT n.id, n.nome, n.telefone, s.descricao, s.valor FROM nota n JOIN servico s ON s.nota_id = n.id  WHERE n.nome = ?`, [nome]);

   

    const exibir_notas_dados_nome = notas_dados_nome[0];

    conexao.release();

    return exibir_notas_dados_nome;
};