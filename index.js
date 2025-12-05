const http = require("http");

const port = 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(`
    <html>
      <head>
        <title>Node + Docker</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #f5f5f5;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
          }
          .card {
            background: white;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.15);
            text-align: center;
          }
          h1 {
            color: #333;
            margin-bottom: 10px;
          }
          p {
            color: #666;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>🚀 Node + Docker</h1>
          <p>Tudo a funcionar corretamente!</p>
          <p>Chegamos ao fim da formação!</p>
        </div>
      </body>
    </html>
  `);
});

server.listen(port, () => {
  console.log(`Servidor a correr na porta ${port}`);
});
