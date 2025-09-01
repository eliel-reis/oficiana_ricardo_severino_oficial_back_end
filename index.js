"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)({
    origin: "http://localhost:3000"
}));
const retornar_notas_1 = __importDefault(require("./service/retornar_notas"));
const retornar_notas_nome_1 = __importDefault(require("./service/retornar_notas_nome"));
const cadastrar_notas_1 = __importDefault(require("./service/cadastrar_notas"));
const atualizar_notas_1 = __importDefault(require("./service/atualizar_notas"));
const deletar_notas_1 = __importDefault(require("./service/deletar_notas"));
const deletar_servico_1 = __importDefault(require("./service/deletar_servico"));
app.get("/notas", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const notas = yield (0, retornar_notas_1.default)();
    const nome = req.query.nome;
    if (typeof nome == "string") {
        const notas_nomes = yield (0, retornar_notas_nome_1.default)(nome);
        if (Object.keys(notas_nomes).length > 0) {
            res.json(notas_nomes);
        }
        else {
            res.status(404).json({ mensagem: "Este cliente não existe!!!" });
        }
    }
    else {
        if (Object.keys(notas).length > 0) {
            res.json(notas);
        }
        else {
            res.status(404).json({ mensagem: "Não existe cliente em nota!!!" });
        }
    }
    ;
}));
app.post("/notas/cadastrar_notas", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { nome, telefone, descricao, valor } = req.body;
    const cadastrar_nota = yield (0, cadastrar_notas_1.default)(nome, telefone, descricao, valor);
    res.status(201).json({ mensagem: cadastrar_nota });
}));
app.post("/notas/atualizar_notas", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id, descricao, valor } = req.body;
    const atualizar_nota = yield (0, atualizar_notas_1.default)(id, descricao, valor);
    res.json({ mensagem: atualizar_nota });
}));
app.delete("/notas/deletar_notas", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const nome = req.query.nome;
    if (typeof nome == "string") {
        const deletar_nota = yield (0, deletar_notas_1.default)(nome);
        res.json({ mensagem: deletar_nota });
    }
}));
app.delete("/notas/deletar_servico/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = Number(req.params.id);
    console.log(id);
    const deletar_servico = yield (0, deletar_servico_1.default)(id);
    res.json({ mensagem: deletar_servico });
}));
app.listen(9000, () => __awaiter(void 0, void 0, void 0, function* () {
    const data = new Date();
    console.log(`O programa iniciou em: ${data}`);
}));
