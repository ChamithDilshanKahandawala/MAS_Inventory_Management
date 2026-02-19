const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/dist/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Add support for SQL files used by Drizzle ORM
config.resolver.sourceExts.push("sql");

module.exports = withNativeWind(config, { input: "./global.css" });