const express = require('express');
const buscarclienteroutes = require('./routes/buscar_cliente.js');
const cuponsroutes = require('./routes/cupons.js');
const loginroutes = require('./routes/login.js');
const db = require('./config/database.js');
const cors= require('cors');
const app = express();

app.use(cors())

const cadastroroutes = require('./routes/guardar_cadastro.js')
const pedidosroutes = require('./routes/pedidos.js');
app.use(express.json());

app.use(buscarclienteroutes);

app.use(cadastroroutes);

app.use(pedidosroutes);

app.use(loginroutes);

app.use(cuponsroutes);

app.get('/produtos', (req, res) => {
    db.all('SELECT * FROM produtos', (erro, resultados) => {
        if (erro) {
            return res.status(500).send('Erro ao buscar produtos');
        }

        res.json(resultados);
    });
});

app.listen(3000, () => {
    console.log('Servidor funcionando na porta 3000!');
});

app.get('/', (req, res) => {
    res.send('Backend da cafeteria funcionando!');
});

