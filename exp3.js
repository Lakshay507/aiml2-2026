const program1=require('http');
const server=program1.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/html'});
    //res.end('Hello World\n');
    res.end('<h1>hello section B FSD Workshop!!!!</h1>');
});
server.listen(3000,()=>{
    console.log('Server running at port 3000');
}
);

