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
exports.default = cadastrar_notas;
const conexao_1 = __importDefault(require("./conexao"));
function cadastrar_notas(nome, telefone, descricao, valor) {
    return __awaiter(this, void 0, void 0, function* () {
        const conexao = yield conexao_1.default.getConnection();
        const [cadastrar_nome_telefone] = yield conexao.execute("INSERT INTO nota (nome, telefone) VALUES (?, ?)", [nome, telefone]);
        const nota_id = cadastrar_nome_telefone.insertId;
        const cadastrar_servico_valor = yield conexao.query("INSERT INTO servico (nota_id, descricao, valor) VALUES (?, ?, ?)", [nota_id, descricao, valor]);
        const descricao_padrao = "Padrão...";
        const valor_padrao = 0;
        const cadastrar_servico_valor_padrao = yield conexao.query("INSERT INTO servico (nota_id, descricao, valor) VALUES (?, ?, ?)", [nota_id, descricao_padrao, valor_padrao]);
        const mensagem = "Nota cadastrada com sucesso!!!";
        conexao.release();
        return mensagem;
    });
}
;
