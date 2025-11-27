import { Router } from 'express';
import PhoneController from '../controllers/PhoneController';

const routes = Router();

routes.post('/', PhoneController.create);

export default routes;