import pool from "./conexao";

export default async function deletar_notas(nome: string) {
    const conexao = await pool.getConnection();
    let mensagem

    const [procurar_nome] = await conexao.query("SELECT nome FROM nota WHERE nome = ? ", [nome] );

    if (Object.keys(procurar_nome).length > 0) {
        const [deletar_nota] = await conexao.query("DELETE FROM nota WHERE nome = ?", [nome]);

        mensagem = "Nota deletada com sucesso!!!"  ;

    } else {
        mensagem = "Este cliente não existe!!!";
    }

    
    conexao.release();

    return mensagem;
}