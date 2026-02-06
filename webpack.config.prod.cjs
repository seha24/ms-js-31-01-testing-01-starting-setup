const path = require('path');

module.exports = {
  mode: 'production', // This triggers automatic minification and optimization
  entry: './app.js',

  target: 'browserslist',

  output: {
    // We add a hash so users always get the newest version when you update your site
    filename: 'main.[contenthash].js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/dist/',
    clean: true,
  },

  // 'source-map' is better for production because it's a separate, lightweight file
  devtool: 'source-map',

  module: {
    rules: [
      {
        test: /\.(?:js|mjs|cjs)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          // It will now automatically pull the presets from .babelrc
        },
      },
    ],
  },
  // Note: No devServer here because production code runs on a real web server!
};
