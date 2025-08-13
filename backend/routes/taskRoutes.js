import { Router } from 'express';
import { createTask, getTasks, getTaskById, updateTask, deleteTask, setStatus } from '../controllers/taskController.js';

const router = Router();

router.get('/', getTasks);
router.get('/:id', getTaskById);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.patch('/:id/status', setStatus);

export default router;
