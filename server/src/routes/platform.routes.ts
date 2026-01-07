import { Router } from 'express';
import { listCategories, listPlatforms } from '../controllers/platform.controller';

const router = Router();

router.get('/categories', listCategories);
router.get('/', listPlatforms);

export default router;
