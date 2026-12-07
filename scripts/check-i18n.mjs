import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { compileFunction } from "node:vm";

import ts from "typescript";

function loadDictionary(path, imports = {}) {
  const file = new URL(path, import.meta.url);
  const filename = fileURLToPath(file);
  // Use the installed compiler so this check also runs on Node 20.
  const { outputText } = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
    fileName: filename,
  });
  const exports = {};
  const loadImport = (specifier) => {
    if (!Object.hasOwn(imports, specifier)) {
      throw new Error(filename + ": unexpected import " + specifier);
    }
    return imports[specifier];
  };
  compileFunction(outputText, ["exports", "require"], { filename })(exports, loadImport);
  return exports;
}

try {
  const pt = loadDictionary("../src/i18n/pt-br.ts");
  // Building the English dictionary checks every localized collection.
  loadDictionary("../src/i18n/en.ts", { "./pt-br": pt });
  console.log("Locale consistency check passed for pt-BR and en.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
