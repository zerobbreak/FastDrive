module.exports = function(api) {
  api.cache(true);
  let plugins = [];

  // React Native Worklets plugin is used by react-native-reanimated
  plugins.push('react-native-worklets/plugin');

  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    plugins,
  };
};
