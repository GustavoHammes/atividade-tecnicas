import { Router } from 'express';
import PersonController from '../controllers/PersonController';

const routes = Router();

routes.post('/', PersonController.create);
routes.get('/', PersonController.list);

export default routes;