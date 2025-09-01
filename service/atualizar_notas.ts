import pool from "./conexao";

export default async function atualizar_notas(id: number, descricao: string, valor: number) {
    const conexao = await pool.getConnection();

    const [notas_existentes] : any = await conexao.query("SELECT id FROM nota WHERE id = ? ", [id]);

    let nota_id: number;

    if (notas_existentes.length > 0) {
        nota_id = id;

        await conexao.query(`INSERT INTO servico (nota_id, descricao, valor) VALUES (?, ?, ?)`, [ nota_id, descricao, valor])
    }

    
    const mensagem = "Nota atualizada com sucesso!!!";

    conexao.release();

    return mensagem;
};