const {createProxyMiddleware} = require('http-proxy-middleware');

module.exports = function (app) {
    app.use('/api', createProxyMiddleware({
        target: 'http://geek.itheima.net/v1_0', pathRewrite: {
            "^/api": ""
        }, changeOrigin: true
    }));
};
