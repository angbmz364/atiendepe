/**
 * Lista textos en portugués del código que no tienen traducción al español.
 *   pnpm exec tsx atiendepe/herramientas/textos-sin-espanol.ts > salida.tsv
 * Columnas: contexto de uso, archivo:línea, texto. El contexto decide si es visible.
 */
import { readFileSync } from "node:fs";
import ts from "typescript";
import { archivosDelCodigo, textoDe } from "./codigo";
import { traduzir } from "../../lib/i18n/dicionario";

const PT = /\b(já|contatos?|nov[oa]s?|quer|vai|fechad[oa]s?|perdid[oa]s?|feito|escolh\w*|negócios?|excluir|salvar|criar|atendimento|atendente|orçamento|chegou|marcad[oa]|agendamentos?|compareceu|entrou|falar|ficou)\b|\w*(lh|nh)[aeiouáéíóúãõ]\w*|[ãõçâêô]|\b(você|não|são|então|também|já|sem|uma?|ao|dos?|das?|pelo|pela|seu|sua|nenhum|nenhuma|hoje|depois|quando|ainda|agora|antes|muito|conversa|empresa|pessoa|equipe|número|horário|usuário)\b|ção\b|ções\b/i;
function contexto(n: ts.Node): string {
  let p: ts.Node | undefined = n.parent;
  for (let i = 0; p && i < 6; i++, p = p.parent) {
    if (ts.isPropertyAssignment(p) || ts.isJsxAttribute(p)) return `prop:${p.name.getText()}`;
    if (ts.isCallExpression(p)) return `call:${p.expression.getText().slice(-40)}`;
    if (ts.isNewExpression(p)) return `new:${p.expression.getText()}`;
    if (ts.isVariableDeclaration(p)) return `var:${p.name.getText()}`;
    if (ts.isReturnStatement(p)) return "return";
    if (ts.isThrowStatement(p)) return "throw";
  }
  return "otro";
}

const tabla = new Set(readFileSync("atiendepe/traducciones.tsv", "utf8").split("\n").map((l) => l.split("\t")[0]));

for (const f of archivosDelCodigo()) {
  const sf = ts.createSourceFile(f, readFileSync(f, "utf8"), ts.ScriptTarget.Latest, true);
  const ver = (n: ts.Node): void => {
    const texto = textoDe(n)?.clave;
    if (texto && texto.length > 2 && PT.test(texto) && !tabla.has(texto) && !ts.isImportDeclaration(n.parent) && traduzir(texto, "es") === texto) {
      const linea = sf.getLineAndCharacterOfPosition(n.getStart()).line + 1;
      console.log([contexto(n), `${f}:${linea}`, texto].join("\t"));
    }
    if (!(ts.isBinaryExpression(n) && textoDe(n))) ts.forEachChild(n, ver);
  };
  ver(sf);
}
