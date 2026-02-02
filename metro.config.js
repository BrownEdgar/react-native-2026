const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

let config = getDefaultConfig(__dirname);
config = withNativeWind(config, { input: "./app/globals.css" });

// Fix: Web can't resolve "./wrap-jsx" from react-native-css-interop
const originalResolveRequest = config.resolver?.resolveRequest;
config.resolver = config.resolver ?? {};
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    moduleName === "./wrap-jsx" &&
    context.originModulePath?.includes("react-native-css-interop")
  ) {
    const dir = path.dirname(context.originModulePath);
    return { type: "sourceFile", filePath: path.join(dir, "wrap-jsx.js") };
  }
  if (typeof originalResolveRequest === "function") {
    return originalResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;