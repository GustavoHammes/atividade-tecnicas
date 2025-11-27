import { Router } from 'express';
import CarByPersonController from '../controllers/CarByPersonController';

const routes = Router();

// Exemplo: GET /carbyperson/12345 (busca carros do dono 12345)
routes.get('/:id', CarByPersonController.list);

export default routes;