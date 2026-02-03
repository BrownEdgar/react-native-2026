const fs = require("fs");
const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Кэш file map в папке проекта — при ошибке "Unable to deserialize" удалите .metro-file-map-cache
const fileMapCacheDir = path.join(__dirname, ".metro-file-map-cache");
if (!fs.existsSync(fileMapCacheDir)) {
  fs.mkdirSync(fileMapCacheDir, { recursive: true });
}
config.fileMapCacheDirectory = fileMapCacheDir;
config.resetCache = true;

module.exports = withNativeWind(config, { input: "./app/globals.css" });
