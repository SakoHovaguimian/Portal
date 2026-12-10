import path from 'node:path';
import ts from 'typescript';
import { createTSPlugin } from 'next/dist/server/typescript/index.js';

// tsc does not load editor plugins. Run Next's installed plugin as well so
// client-boundary and route diagnostics cannot pass the command-line checks.
const root = process.cwd();
const sourceDirectory = `${path.join(root, 'src')}${path.sep}`;
const config = ts.readConfigFile('tsconfig.json', ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
// TypeScript can return forward slashes even when the native separator is a backslash.
const sourceFiles = parsed.fileNames.filter((file) => path.resolve(file).startsWith(sourceDirectory));
const host = {
  ...ts.sys,
  // The language service expects a method, while ts.sys exposes a boolean.
  useCaseSensitiveFileNames: () => ts.sys.useCaseSensitiveFileNames,
  getScriptFileNames: () => parsed.fileNames,
  getScriptVersion: () => '0',
  getScriptSnapshot: (file) => {

    const source = ts.sys.readFile(file);
    return source === undefined
      ? undefined
      : ts.ScriptSnapshot.fromString(source);

  },
  getCompilationSettings: () => parsed.options,
  getCurrentDirectory: () => root,
  getDefaultLibFileName: (options) => ts.getDefaultLibFilePath(options),
  getCanonicalFileName: (file) => file,
  getNewLine: () => ts.sys.newLine,
};
const service = ts.createLanguageService(host);
const plugin = createTSPlugin({ typescript: ts }).create({
  languageService: service,
  config: { name: 'next', enabled: true },
  project: {
    getCurrentDirectory: () => root,
    projectService: { logger: { info() {} } },
  },
});

try {

  const diagnostics = [
    ...(config.error ? [config.error] : []),
    ...parsed.errors,
    ...sourceFiles.flatMap((file) => plugin.getSemanticDiagnostics(file)),
  ].filter(
    (diagnostic) =>
      diagnostic.category === ts.DiagnosticCategory.Error ||
      diagnostic.category === ts.DiagnosticCategory.Warning,
  );
  if (diagnostics.length) {

    console.error(ts.formatDiagnosticsWithColorAndContext(diagnostics, host));
    process.exitCode = 1;

  } else {
    console.log('Next.js editor check passed with no warnings.');
  }

} finally {
  service.dispose();
}
