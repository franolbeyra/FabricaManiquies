import express from'express';
import { getPiezas, createPieza, getTiposPieza, deletePieza } from'../controllers/piezaController.js';
const router = express.Router();

router.get('/', getPiezas);
router.get('/tipos', getPiezas); 
router.post('/', createPieza);
router.delete('/:id', deletePieza);

export default router;