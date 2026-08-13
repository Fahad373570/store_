import express from "express";
const router = express.Router();

import { 
  getProducts, 
  createProduct, 
  deleteProduct, 
  updateProduct 
} from '../controller/product.controller.js';

router.get('/', getProducts);
router.post('/', createProduct);
router.delete('/:id', deleteProduct);
router.put('/:id', updateProduct);

export default router;