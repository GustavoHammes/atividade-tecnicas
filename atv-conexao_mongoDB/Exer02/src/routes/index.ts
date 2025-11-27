import { Router } from 'express';
import stateRoutes from './state';
import cityRoutes from './city';
import districtRoutes from './district';

const routes = Router();

routes.use(stateRoutes);
routes.use(cityRoutes);
routes.use(districtRoutes);

export default routes;