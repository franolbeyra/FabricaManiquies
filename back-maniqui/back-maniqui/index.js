import express  from 'express';
import cors from 'cors';
import './src/config/db.js'; 

import piezaRoutes from'./src/routes/piezaRoutes.js';
import maniquiRoutes from'./src/routes/maniquiRoutes.js';
import ensamblajeRoutes from'./src/routes/ensamblajeRoutes.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/pieza', piezaRoutes);
app.use('/maniqui', maniquiRoutes);
app.use('/ensamblaje', ensamblajeRoutes); 

app.get('/', (req, res) => {
    res.send('Servidor de Maniquíes corriendo con arquitectura limpia.');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});