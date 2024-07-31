const http = require('http');

const server = http.createServer((req, res) => {
    if(req.url == '/home'){
        res.writeHead(200,{'content-type':'text/html'});
        res.end('<h1>Hello World</h1>');
    }else{
        res.end('Not Found');
    }

});

server.listen(3000,() => {
    console.log('3000');
})