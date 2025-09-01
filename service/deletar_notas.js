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
exports.default = deletar_notas;
const conexao_1 = __importDefault(require("./conexao"));
function deletar_notas(nome) {
    return __awaiter(this, void 0, void 0, function* () {
        const conexao = yield conexao_1.default.getConnection();
        let mensagem;
        const [procurar_nome] = yield conexao.query("SELECT nome FROM nota WHERE nome = ? ", [nome]);
        if (Object.keys(procurar_nome).length > 0) {
            const [deletar_nota] = yield conexao.query("DELETE FROM nota WHERE nome = ?", [nome]);
            mensagem = "Nota deletada com sucesso!!!";
        }
        else {
            mensagem = "Este cliente não existe!!!";
        }
        conexao.release();
        return mensagem;
    });
}
