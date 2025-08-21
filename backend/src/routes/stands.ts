import { Router } from 'express';
import { StandsManager } from '../models/StandsManager';
import { OccupyStandRequest, FreeStandRequest } from '../types';

const standsManager = new StandsManager();
const router = Router();

// GET /api/stands - Получить все стенды
router.get('/', (req, res) => {
  const stands = standsManager.getAllStands();
  res.json(stands);
});

// GET /api/stands/stats - Получить статистику
router.get('/stats', (req, res) => {
  const stats = standsManager.getStatistics();
  res.json(stats);
});

// GET /api/stands/activity - Получить историю действий
router.get('/activity', (req, res) => {
  const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
  const logs = standsManager.getActivityLog(limit);
  res.json(logs);
});

// GET /api/stands/:id - Получить стенд по ID
router.get('/:id', (req, res) => {
  const standId = parseInt(req.params.id);
  const stand = standsManager.getStandById(standId);
  
  if (!stand) {
    return res.status(404).json({ error: 'Стенд не найден' });
  }

  res.json(stand);
});

// POST /api/stands/:id/occupy - Занять стенд
router.post('/:id/occupy', (req, res) => {
  const standId = parseInt(req.params.id);
  const request: OccupyStandRequest = req.body;

  if (!request.userName) {
    return res.status(400).json({ error: 'Имя пользователя обязательно' });
  }

  const result = standsManager.occupyStand(standId, request);

  if (!result.success) {
    return res.status(400).json({ error: result.error });
  }

  res.json(result.stand);
});

// POST /api/stands/:id/free - Освободить стенд
router.post('/:id/free', (req, res) => {
  const standId = parseInt(req.params.id);
  const request: FreeStandRequest = req.body;

  const result = standsManager.freeStand(standId, request);

  if (!result.success) {
    return res.status(400).json({ error: result.error });
  }

  res.json(result.stand);
});

export default router;
