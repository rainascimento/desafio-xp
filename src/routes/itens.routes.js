import { Router } from 'express';
import {
  createItem, listItens, getItem,
  searchItensByProdutoNome, countItens,
  updateItem, deleteItem
} from '../controllers/itens.controller.js';

const router = Router();

router.post('/', createItem);
router.get('/', listItens);
router.get('/count', countItens);
router.get('/search', searchItensByProdutoNome);
router.get('/:id', getItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);

export default router;
