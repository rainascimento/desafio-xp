import { Router } from 'express';
import {
  createPedido, listPedidos, getPedido,
  searchPedidosByClienteNome, countPedidos,
  updatePedido, deletePedido
} from '../controllers/pedidos.controller.js';

const router = Router();

router.post('/', createPedido);
router.get('/', listPedidos);
router.get('/count', countPedidos);
router.get('/search', searchPedidosByClienteNome);
router.get('/:id', getPedido);
router.put('/:id', updatePedido);
router.delete('/:id', deletePedido);

export default router;
