import { Router } from 'express';
import { authenticate } from '../middlewares/auth';
import { deleteCoverLetter, getCoverLetters, upsertCoverLetter } from '../controllers/cover-letter.controller';

const router = Router();

router.use(authenticate);

router.get('/', getCoverLetters);
router.post('/', upsertCoverLetter);
router.delete('/:id', deleteCoverLetter);

export default router;
