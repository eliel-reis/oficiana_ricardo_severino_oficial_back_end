import { ResultSetHeader } from "mysql2";
import pool from "./conexao";

export default async function cadastrar_notas(nome: string, telefone: string, descricao:string, valor:number) {
    const conexao = await pool.getConnection();

    const [cadastrar_nome_telefone] = await conexao.execute<ResultSetHeader>("INSERT INTO nota (nome, telefone) VALUES (?, ?)", [nome, telefone]);

   

    const nota_id = cadastrar_nome_telefone.insertId;

    const cadastrar_servico_valor = await conexao.query("INSERT INTO servico (nota_id, descricao, valor) VALUES (?, ?, ?)", [nota_id, descricao, valor])

    const descricao_padrao = "Padrão...";

    const valor_padrao = 0;

    

    const cadastrar_servico_valor_padrao = await conexao.query("INSERT INTO servico (nota_id, descricao, valor) VALUES (?, ?, ?)", [nota_id, descricao_padrao, valor_padrao])


    const mensagem = "Nota cadastrada com sucesso!!!"

    conexao.release();



    return mensagem;
};