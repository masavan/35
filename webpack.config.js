const path = require('path');
//const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerWebpackPlugin = require('css-minimizer-webpack-plugin');
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const optimization = () => ({
    splitChunks: {
        chunks: 'all',
    },
    minimizer: [
        new CssMinimizerWebpackPlugin(),
        new TerserPlugin()
    ]
});
const isDev = process.env.NODE_ENV === 'development';
module.exports = {

    target: isDev ? 'web' : 'browserslist',

    entry: './src/index.js',
    output: {
        path: path.resolve(__dirname, './dist'),
        filename: isDev ? 'js/[name].js' : 'js/[name].[contenthash].js',
        chunkFilename: isDev ? 'js/[name].chunk.js' : 'js/[name].[contenthash].chunk.js',
        publicPath: '/',
    },
    module: {
        rules: [
            {
            test: /\.css$/i,
            use: [
               isDev ? 'style-loader' :MiniCssExtractPlugin.loader,
                'css-loader'
            ]
             },
            {
                test: /\.less$/i,
                use: [
                    isDev ? 'style-loader' :MiniCssExtractPlugin.loader,
                    'css-loader',
                    'less-loader'
                ]
            },
            {
                test: /\.s[ac]ss$/,
                use: [
                    isDev ? 'style-loader' :MiniCssExtractPlugin.loader,
                    'css-loader',
                    'sass-loader',
                ]
            },

            {
                test: /\.tsx?$/i,
                loader: 'ts-loader',
                exclude: /node_modules/,
            },
            {
                test: /\.js$/i,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env']
                    },
                }
            },
            {
                test:  /\.(jpg|png|svg|jpeg|gif)$/,
                type: 'asset/resource',
                generator: {
                    filename: 'assets/images/[name].[contenthash][ext]',
                }
                },
            {
                test: /\.(woff|woff2|ttf|eot)$/i,
                type: 'asset/resource',
                generator: {
                filename: 'assets/fonts/[name].[contenthash][ext]', }
            }
        ]
    },
    resolve: {
        extensions: [ '.tsx', '.ts', '.js' ],
    },
    plugins: [
        new HtmlWebpackPlugin({template: './src/index.html'}),
        new CleanWebpackPlugin(),
        ...(isDev ? [] : [new MiniCssExtractPlugin({
            filename: 'css/[name].[contenthash].css',
        })]),

                 /* new CopyWebpackPlugin({
             patterns: [
                 { from: 'src/images', to: 'images' }
             ],
         }),*/
    ],
    optimization: optimization(),
    devServer: {
        static: {
            directory: path.join(__dirname, 'dist'),
        },
        port: 9000,
        open: true,
        hot: true,
        historyApiFallback: true,//Якщо ти не можеш знайти запитаний файл, не видавай помилку, а просто віддай index.html
    }
}