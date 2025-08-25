import { Router } from 'express';
import {
  createCliente, listClientes, getCliente,
  searchClientesByName, countClientes,
  updateCliente, deleteCliente
} from '../controllers/clientes.controller.js';

const router = Router();

router.post('/', createCliente);
router.get('/', listClientes);
router.get('/count', countClientes);
router.get('/search', searchClientesByName);
router.get('/:id', getCliente);
router.put('/:id', updateCliente);
router.delete('/:id', deleteCliente);

export default router;
