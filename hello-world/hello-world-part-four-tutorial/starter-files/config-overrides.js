module.exports = function override(config) {
  config.resolve.fallback = {
    "fs": false,
    "path": require.resolve("path-browserify"),
    "http": require.resolve("stream-http"),
    "https": require.resolve("https-browserify"),
    "zlib": require.resolve("browserify-zlib"),
    "url": require.resolve("url/"),
    "assert": require.resolve("assert/"),
    "stream": require.resolve("stream-browserify")
  };
  return config;
};