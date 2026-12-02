const http = require('http');
const os = require('os');

console.log('Test server starting...');

http.createServer((req, res) => {
	res.writeHead(200);
	res.end(
		`Container Hostname: ${os.hostname()}\n`
	);
}).listen(8080);
