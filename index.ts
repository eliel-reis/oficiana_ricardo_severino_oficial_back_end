import express from "express";
import cors from "cors";

 
const app = express();

app.use(express.json());

app.use(cors({
    origin: "http://localhost:3000"
}));

import retornar_notas from "./service/retornar_notas";
import retornar_notas_nome from "./service/retornar_notas_nome";
import cadastrar_notas from "./service/cadastrar_notas";
import atualizar_notas from "./service/atualizar_notas";
import deletar_notas from "./service/deletar_notas";
import deletar_servicos from "./service/deletar_servico";

app.get("/notas", async (req, res) => {
    const notas = await retornar_notas();

    const nome = req.query.nome;

    if (typeof nome == "string")  {
        const notas_nomes = await retornar_notas_nome(nome);

        if (Object.keys(notas_nomes).length > 0) {
            res.json(notas_nomes);
        } else {
            res.status(404).json({mensagem: "Este cliente não existe!!!"})
        }
    } else {
        if (Object.keys(notas).length > 0){
            res.json(notas);
        } else {
            res.status(404).json({mensagem: "Não existe cliente em nota!!!"})
        }
        
    };
    

    
});

app.post("/notas/cadastrar_notas", async (req, res) => {
    const {nome, telefone, descricao, valor} = req.body;
    const cadastrar_nota = await cadastrar_notas(nome, telefone, descricao, valor);

    res.status(201).json({mensagem: cadastrar_nota});
});

app.post("/notas/atualizar_notas", async (req, res) => {
    const {id, descricao, valor} = req.body;
    const atualizar_nota = await atualizar_notas(id, descricao, valor);

    res.json({mensagem: atualizar_nota});
});


app.delete("/notas/deletar_notas", async (req, res) => {
    const nome = req.query.nome;
    
    if (typeof nome == "string") {
        const deletar_nota = await deletar_notas(nome);

      
        res.json({mensagem: deletar_nota});

    }
    
})

app.delete("/notas/deletar_servico/:id", async (req, res) => {
    const id: number = Number(req.params.id) ;
    
        console.log(id)
    
        const deletar_servico = await deletar_servicos(id);

      
        res.json({mensagem: deletar_servico});
    
    
})

app.listen(9000, async () => {
    const data = new Date();
    console.log(`O programa iniciou em: ${data}`);
} )