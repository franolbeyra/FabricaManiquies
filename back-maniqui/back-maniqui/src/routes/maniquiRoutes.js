import express from'express';
import { getManiquies, createManiqui, deleteManiqui} from'../controllers/maniquiController.js';
const router = express.Router();

router.get('/', getManiquies);
router.post('/', createManiqui);
router.delete('/:id', deleteManiqui);

export default router;