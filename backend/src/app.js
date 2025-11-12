import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import usuarioRoutes from './routes/usuarioRoutes.js';
import transaccionRoutes from './routes/TransaccionRoutes.js';
import categoriaRoutes from './routes/CategoriaRoutes.js'; // ✅ NUEVO
import path from 'path';


dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/transacciones', transaccionRoutes);
app.use('/api/categorias', categoriaRoutes); // ✅ NUEVO
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));



app.get('/', (req, res) => {
  res.send('Backend de FintraX funcionando');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});