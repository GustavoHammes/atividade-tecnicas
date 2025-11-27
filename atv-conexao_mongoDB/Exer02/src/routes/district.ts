import { Router } from 'express';
import DistrictController from '../controllers/DistrictController';

const routes = Router();

// Rotas para Bairros (dentro de cities dentro de states)
routes.post('/states/:stateId/cities/:cityId/districts', DistrictController.addDistrict);
routes.get('/states/:stateId/cities/:cityId/districts', DistrictController.listDistricts);

export default routes;