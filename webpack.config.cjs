const path = require('path');

module.exports = {
  mode: 'development',
  entry: './app.js',

  output: {
    filename: 'main.js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/dist/',
    clean: true, // Replaces CleanWebpackPlugin
  },

  devtool: 'eval-cheap-module-source-map',

  devServer: {
    static: './',
    hot: true,
  },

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
};
