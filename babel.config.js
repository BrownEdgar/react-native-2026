module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    // Если на Android спиннер не исчезает — замените presets на: ["babel-preset-expo"], без nativewind.
    plugins: [
      "react-native-reanimated/plugin", // обязательно последним (Android)
    ],
  };
};