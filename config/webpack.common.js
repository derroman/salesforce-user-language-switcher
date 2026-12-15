'use strict';

const CopyWebpackPlugin = require('copy-webpack-plugin');

const PATHS = require('./paths');

// To re-use webpack configuration across templates,
// CLI maintains a common webpack configuration file - `webpack.common.js`.
// Whenever user creates an extension, CLI adds `webpack.common.js` file
// in template's `config` folder
const common = {
  output: {
    // the build folder to output bundles and assets in.
    path: PATHS.build,
    // the filename template for entry chunks
    filename: '[name].js',
  },
  devtool: 'source-map',
  stats: {
    all: false,
    errors: true,
    builtAt: true,
  },
  // Files from `public` are shipped exactly as they are. Without these flags
  // webpack minifies copied CSS and HTML files on its own.
  experiments: {
    css: false,
    html: false,
  },
  plugins: [
    // Copy static assets from `public` folder to `build` folder
    new CopyWebpackPlugin({
      patterns: [
        {
          from: '**/*',
          context: 'public',
        },
        // The license texts have to accompany the packaged extension
        { from: 'LICENSE' },
        { from: 'THIRD-PARTY-NOTICES.md' },
      ]
    }),
  ],
};

module.exports = common;
