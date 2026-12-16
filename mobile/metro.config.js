const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// O query-string 7 (do expo-router) faz require() do decode-uri-component, cuja versão corrigida
// é só ESM: sem o shim, todo link com parâmetros quebraria. Remover junto com o override no package.json.
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'decode-uri-component' && /[\\/]query-string[\\/]/.test(context.originModulePath)) {
    return { type: 'sourceFile', filePath: path.join(__dirname, 'shims', 'decode-uri-component.js') };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
