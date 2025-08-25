import { Router } from 'express';
import {
  createProduto, listProdutos, getProduto,
  searchProdutosByName, countProdutos,
  updateProduto, deleteProduto
} from '../controllers/produtos.controller.js';

const router = Router();

router.post('/', createProduto);
router.get('/', listProdutos);
router.get('/count', countProdutos);
router.get('/search', searchProdutosByName);
router.get('/:id', getProduto);
router.put('/:id', updateProduto);
router.delete('/:id', deleteProduto);

export default router;
