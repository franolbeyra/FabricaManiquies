import express from'express';
import { ensamblarPieza, getEnsamblajes} from'../controllers/ensamblajeController.js';
const router = express.Router();

router.post('/', ensamblarPieza);
router.get('/', getEnsamblajes);

export default router;