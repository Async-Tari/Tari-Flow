import express, { Router } from 'express';
import { classify, getHistory } from '../controllers/classifyController';

const router: Router = express.Router();

router.post('/classify', classify);
router.get('/history', getHistory);

export default router;
