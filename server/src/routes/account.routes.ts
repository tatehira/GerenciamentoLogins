import express from 'express';
import { createAccount, listAccounts, revealPassword } from '../controllers/account.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = express.Router();

router.use(authenticate);

router.post('/', createAccount);
router.get('/', listAccounts);
router.get('/:id/reveal', revealPassword);

export default router;
