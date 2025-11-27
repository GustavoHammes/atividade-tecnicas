import { Router } from 'express';
import CityController from '../controllers/CityController';

const routes = Router();

// Rotas para Cidades (dentro de states)
routes.post('/states/:stateId/cities', CityController.addCity);
routes.get('/states/:stateId/cities', CityController.listCities);

export default routes;