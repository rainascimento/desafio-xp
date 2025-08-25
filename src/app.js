import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import clientesRoutes from './routes/clientes.routes.js';
import produtosRoutes from './routes/produtos.routes.js';
import pedidosRoutes from './routes/pedidos.routes.js';
import itensRoutes from './routes/itens.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Frontend estático
app.use(express.static(path.join(__dirname, '../web')));

// Rotas da API
app.use('/clientes', clientesRoutes);
app.use('/produtos', produtosRoutes);
app.use('/pedidos', pedidosRoutes);
app.use('/itens', itensRoutes);

// Healthcheck
app.get('/health', (_, res) => res.json({ ok: true, name: 'my-store-api' }));

export default app;
