const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const Server = http.createServer((req, res) => {

    const filePath = path.join(
        __dirname,
        'public',
        req.url === '/' ? 'index.html' : req.url
    );

    const extName = String(path.extname(filePath)).toLowerCase();

    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json'
    };

    const contentType =
        mimeTypes[extName] || 'application/octet-stream';

    fs.readFile(filePath, (err, content) => {

        if (err) {

            if (err.code === 'ENOENT') {

                fs.readFile(
                    path.join(__dirname, 'public', '404.html'),
                    (err, content) => {

                        res.writeHead(404, {
                            'Content-Type': 'text/html'
                        });

                        res.end(content, 'utf-8');
                    }
                );

            } else {

                res.writeHead(500, {
                    'Content-Type': 'text/plain'
                });

                res.end('Internal Server Error', 'utf-8');
            }

        } else {

            res.writeHead(200, {
                'Content-Type': contentType
            });

            res.end(content, 'utf-8');
        }
    });
});

Server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});