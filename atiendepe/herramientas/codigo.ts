import { readdirSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const recorrer = (d: string): string[] =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) => {
    const p = join(d, e.name);
    if (e.isDirectory()) return /^(i18n|node_modules|__.*|design|vitrine-agenda)$/.test(e.name) ? [] : recorrer(p);
    return /\.tsx?$/.test(e.name) && !/\.(test|spec)\.|\.d\.ts$/.test(e.name) ? [p] : [];
  });

export const archivosDelCodigo = (): string[] => ["app", "components", "lib", "workers", "hooks"].flatMap(recorrer);

/** "a" + "b" es una sola frase; null si hay algo que no es literal. */
function unido(n: ts.Node): string | null {
  if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) return n.text;
  if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    const a = unido(n.left);
    const b = unido(n.right);
    return a === null || b === null ? null : a + b;
  }
  return null;
}

/** Texto traducible de un nodo: `clave` como aparece en la tabla, `valor` sin compactar. */
export function textoDe(n: ts.Node): { clave: string; valor: string } | null {
  let valor: string | null = null;
  if (ts.isBinaryExpression(n)) valor = unido(n);
  else if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isJsxText(n)) valor = n.text;
  else if (ts.isTemplateExpression(n)) valor = n.getText().slice(1, -1);
  return valor === null ? null : { clave: valor.trim().replace(/\s+/g, " "), valor };
}
