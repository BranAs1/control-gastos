const express = require('express');
const cors = require('cors');

const gastoRoutes = require('./routes/gastoRoutes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/gastos', gastoRoutes);

app.get('/', (req, res) => {
    res.send('API de Control de Gastos funcionando');
});

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});