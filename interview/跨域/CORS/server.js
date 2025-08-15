const http = require('http');

http.createServer(function (req, res) {
    //开启cors
    res.writeHead(200,{
        //设置允许的源
        'Access-Control-Allow-Origin':'*', // http://localhost:3000
        'access-control-allow-methods':'GET, POST, OPTIONS'
    })
    res.end('hello world')
}).listen(3000);