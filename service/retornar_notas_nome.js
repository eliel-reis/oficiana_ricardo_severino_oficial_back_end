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
exports.default = retornar_notas_nome;
const conexao_1 = __importDefault(require("./conexao"));
function retornar_notas_nome(nome) {
    return __awaiter(this, void 0, void 0, function* () {
        const conexao = yield conexao_1.default.getConnection();
        const notas_dados_nome = yield conexao.query(`SELECT n.id, n.nome, n.telefone, s.descricao, s.valor FROM nota n JOIN servico s ON s.nota_id = n.id  WHERE n.nome = ?`, [nome]);
        const exibir_notas_dados_nome = notas_dados_nome[0];
        conexao.release();
        return exibir_notas_dados_nome;
    });
}
;
