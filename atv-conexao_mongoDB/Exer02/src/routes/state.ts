import { Router } from 'express';
import StateController from '../controllers/StateController';

const routes = Router();

// Rotas para /states
routes.post('/states', StateController.create);
routes.get('/states', StateController.list);

export default routes;