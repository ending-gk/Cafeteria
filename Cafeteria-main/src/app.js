const express = require('express');
const buscarclienteroutes = require('./routes/buscar_cliente.js');
const cuponsroutes = require('./routes/cupons.js');
const loginroutes = require('./routes/login.js');
const verificar_adminroutes = require('./routes/verificar_admin.js');
const produtosroutes = require('./routes/produtos.js');
const historicoPedidosRoutes = require('./routes/historico_pedidos');
const cors= require('cors');
const app = express();

app.use(express.static('.'));
app.set('view engine', 'ejs');
app.set('views', './view/Pages/adm');

app.use(cors())

const cadastroroutes = require('./routes/guardar_cadastro.js')
const pedidosroutes = require('./routes/pedidos.js');
app.use(express.json());

app.use(buscarclienteroutes);

app.use(cadastroroutes);

app.use(pedidosroutes);

app.use(loginroutes);

app.use(cuponsroutes);

app.use(verificar_adminroutes);

app.use(produtosroutes);

app.use(historicoPedidosRoutes);


app.listen(3000, () => {
    console.log('Servidor funcionando na porta 3000!');
});

app.get('/', (req, res) => {
    res.send('Backend da cafeteria funcionando!');
});


