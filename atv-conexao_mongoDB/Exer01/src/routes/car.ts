import { Router } from 'express';
import CarController from '../controllers/CarController';

const routes = Router();

routes.post('/', CarController.create);
routes.get('/', CarController.list);

export default routes;