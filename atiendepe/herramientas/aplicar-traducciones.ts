/**
 * Sustituye en el código los textos de atiendepe/traducciones.tsv (portugués<TAB>español).
 * Se ejecuta SOLO al compilar la imagen: el repositorio conserva el código original.
 *   pnpm exec tsx atiendepe/herramientas/aplicar-traducciones.ts
 */
import { readFileSync, writeFileSync } from "node:fs";
import ts from "typescript";
import { archivosDelCodigo, textoDe } from "./codigo";

const tabla = new Map(
  readFileSync("atiendepe/traducciones.tsv", "utf8").split("\n").filter(Boolean)
    .map((l) => l.split("\t") as [string, string]),
);
const usados = new Set<string>();

for (const f of archivosDelCodigo()) {
  const fuente = readFileSync(f, "utf8");
  const sf = ts.createSourceFile(f, fuente, ts.ScriptTarget.Latest, true);
  const cambios: [number, number, string][] = [];
  const ver = (n: ts.Node): void => {
    const texto = textoDe(n);
    const es = texto === null ? undefined : tabla.get(texto.clave);
    if (texto && es !== undefined) {
      usados.add(texto.clave);
      let nuevo: string;
      if (ts.isJsxText(n)) nuevo = n.text.replace(n.text.trim(), () => es);
      else if (ts.isTemplateExpression(n)) nuevo = "`" + (/^\s*/.exec(texto.valor)?.[0] ?? "") + es + (/\s*$/.exec(texto.valor)?.[0] ?? "") + "`";
      else if (ts.isJsxAttribute(n.parent)) nuevo = `{${JSON.stringify(es)}}`;
      else {
        // Los espacios de los extremos separan frases concatenadas: se conservan.
        const [, antes = "", despues = ""] = /^(\s*)[\s\S]*?(\s*)$/.exec(texto.valor) ?? [];
        nuevo = JSON.stringify(antes + es + despues);
      }
      cambios.push([ts.isJsxText(n) ? n.pos : n.getStart(), n.end, nuevo]);
      return;
    }
    ts.forEachChild(n, ver);
  };
  ver(sf);
  if (!cambios.length) continue;
  let salida = fuente;
  for (const [a, b, nuevo] of cambios.reverse()) salida = salida.slice(0, a) + nuevo + salida.slice(b);
  writeFileSync(f, salida);
}
console.log(`${usados.size}/${tabla.size} textos aplicados`);
for (const k of tabla.keys()) if (!usados.has(k)) console.log("sin uso:", k.slice(0, 80));
