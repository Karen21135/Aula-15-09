const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const PORT = 3001;
app.use(express.json()); // For Express 4.16.0 and above 


// Configuração do MySQL (igual ao docker-compose)
const dbConfig = {
  host: "mysql",       // nome do serviço no docker-compose
  user: "appuser",
  password: "apppass",
  database: "appdb"
};

app.get("/", (req, res) => {
  //res.json({ message: "Node.js está rodando no Docker!" });
   htmlstring = `  <!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Documentação da API - Aurora</title>
    <style>
      /* Cores */
      :root {
        --azul-claro: #621effff;
        --azul-escuro: #003366;
        --preto: #000000;
        --cinza-claro: #f4f4f4;
      }

      body {
        font-family: Arial, sans-serif;
        background-color: var(--cinza-claro);
        color: var(--azul-escuro);
        margin: 0;
        padding: 0;
      }

      header {
        background-color: var(--azul-escuro);
        color: white;
        padding: 20px;
        text-align: center;
      }

      header h1 {
        font-size: 2em;
        margin: 0;
      }

      .content {
        padding: 20px;
      }

      h2 {
        color: var(--azul-claro);
      }

      .endpoint {
        background-color: var(--preto);
        color: white;
        padding: 10px;
        margin: 10px 0;
        font-family: monospace;
        border-radius: 5px;
      }

      pre {
        background-color: var(--cinza-claro);
        padding: 10px;
        border-radius: 5px;
      }

      footer {
        background-color: var(--azul-escuro);
        color: white;
        text-align: center;
        padding: 10px;
        position: fixed;
        bottom: 0;
        width: 100%;
      }
    </style>
  </head>
  <body>
    <header>
      <h1>Documentação da API - Aurora</h1>
    </header>

    <div class="content">
      <h2>Descrição</h2>
      <p>
        A API "Aurora" é uma API simples construída com Express.js. Seu objetivo é
        retornar uma string HTML como resposta para o endpoint fornecido.
      </p>

      <h2>Base URL</h2>
      <p>
        A base da URL para acessar a API é:
        <div class="endpoint">http://localhost:3001/</div>
      </p>

      <h2>Endpoint: /</h2>
      <h3>Método: GET</h3>
      <p>Este endpoint retorna uma string HTML com a seguinte estrutura:</p>

      <h3>Resposta</h3>
      <pre>
        <!DOCTYPE html>
        <html>
          <head>
            <title>Express HTMLString</title>
          </head>
          <body>
            <h1>Hello from express!</h1>
            <p>This is an HTML string sent as a response.</p>
          </body>
        </html>
      </pre>

      <h3>Código de Status:</h3>
      <p><strong>200 OK</strong>: Quando a requisição é bem-sucedida e o conteúdo HTML é retornado corretamente.</p>

      <h2>Como Testar</h2>
      <ol>
        <li>Certifique-se de que você tenha o Node.js e o Express instalados.</li>
        <li>Instale as dependências com o comando:</li>
        <pre>npm install express</pre>
        <li>Execute o servidor com o comando:</li>
        <pre>node app.js</pre>
        <li>Abra seu navegador ou use uma ferramenta como o Postman e acesse <strong>http://localhost:3001/</strong></li>
      </ol>
    </div>

    <footer>
      <p>&copy; 2023 API Aurora. Todos os direitos reservados.</p>
    </footer>
  </body>
</html>
    `
  res.send(htmlstring)
  
  });


app.get("/api/v1/cliente", async (req, res) => {

  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM clientes");
    await connection.end();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/v1/cliente", async (req, res) => {
  try {

       

    const { nome, email, telefone } = req.body;

    if (!nome || !email || !telefone) {
      return res.status(400).json({ error: "Campos obrigatórios: nome, email, telefone" });
    } 

    const connection = await mysql.createConnection(dbConfig);

    const [result] = await connection.execute(
      "INSERT INTO clientes (nome, email, telefone) VALUES (?, ?, ?)", 
      [nome, email, telefone]
    );

    await connection.end();

    res.status(201).json({
      message: "Cliente criado com sucesso!",
      clienteId: result.insertId,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




app.listen(PORT, () => {
  console.log(`🚀 Servidor Node rodando na porta ${PORT}`);

});

