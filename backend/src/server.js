require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// APIs Routing
app.use('/api/v1/auth', require('./routes/v1/auth.routes'));
app.use('/api/v1/clientes', require('./routes/v1/cliente.routes'));
app.use('/api/v1/productos', require('./routes/v1/producto.routes'));

// APIs v2
app.use('/api/v2/auth', require('./routes/v2/auth.routes'));
app.use('/api/v2/clientes', require('./routes/v2/cliente.routes'));
app.use('/api/v2/productos', require('./routes/v2/producto.routes'));

app.listen(3000, () => {
    console.log(`Server is running on port 3000`);
});