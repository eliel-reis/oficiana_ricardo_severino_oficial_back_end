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
exports.default = atualizar_notas;
const conexao_1 = __importDefault(require("./conexao"));
function atualizar_notas(id, descricao, valor) {
    return __awaiter(this, void 0, void 0, function* () {
        const conexao = yield conexao_1.default.getConnection();
        const [notas_existentes] = yield conexao.query("SELECT id FROM nota WHERE id = ? ", [id]);
        let nota_id;
        if (notas_existentes.length > 0) {
            nota_id = id;
            yield conexao.query(`INSERT INTO servico (nota_id, descricao, valor) VALUES (?, ?, ?)`, [nota_id, descricao, valor]);
        }
        const mensagem = "Nota atualizada com sucesso!!!";
        conexao.release();
        return mensagem;
    });
}
;
