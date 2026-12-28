// Metro must treat .riv as an asset, or `import rewardsRiv from './rewards.riv'` fails.
// Expo version from the Rive docs. Generate this file with: npx expo customize metro.config.js
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Add support for `.riv` files
config.resolver.assetExts.push("riv");

module.exports = config;
