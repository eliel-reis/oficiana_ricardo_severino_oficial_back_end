import pool from "./conexao";

export default async function deletar_servicos(id: number) {
    const conexao = await pool.getConnection();
    let mensagem

  
    try {
        const [deletar_nota] = await conexao.query("DELETE FROM servico WHERE id_original = ?", [id]);

        mensagem = "Nota deletada com sucesso!!!"  ;

    } catch(err) { 
        mensagem = "Erro ao deletar serviço!!!"+err;
    }
    
    
    conexao.release();

    return mensagem;
}