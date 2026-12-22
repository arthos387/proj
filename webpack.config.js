const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin'); 
 
module.exports = { 
  entry: './src/index.tsx', 
  output: { 
    filename: 'bundle.js', 
    path: path.resolve(__dirname, 'dist'), 
    clean: true,  // Очищает папку dist перед каждым билдом 
  }, 
  mode: 'development', 
  devtool: 'inline-source-map', 
  devServer: { 
    historyApiFallback:true,
    static: './dist', 
    hot: true,  // Для перезагрузки при изменениях 
  }, 
  resolve:{
    extensions: ['.tsx', '.ts', '.js'],
  },
  module: { 
    rules: [ 
      { 
        test: /\.tsx?$/,  
        use:'ts-loader', 
        exclude: /node_modules/, 
      
        }, 
      ],
      },
  plugins: [ 
    new HtmlWebpackPlugin({ 
      template: './src/index.html',  // Шаблон для HTML 
    }), 
  ], 
};
