const ts = require('typescript');

module.exports = {
  process(sourceText, sourcePath) {
    const result = ts.transpileModule(sourceText, {
      compilerOptions: {
        target: ts.ScriptTarget.ES2015,
        module: ts.ModuleKind.CommonJS,
        esModuleInterop: true,
      },
      fileName: sourcePath,
    });

    return {
      code: `${result.outputText}\nmodule.exports = exports.default;`,
    };
  },
};
