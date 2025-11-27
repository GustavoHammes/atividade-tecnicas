import { Router } from 'express';
import personRoutes from './person';
import carRoutes from './car';
import phoneRoutes from './phone';
import carByPersonRoutes from './carbyperson';

const routes = Router();

// Define os prefixos das rotas
routes.use('/people', personRoutes);
routes.use('/cars', carRoutes);
routes.use('/phones', phoneRoutes);
routes.use('/carbyperson', carByPersonRoutes);

export default routes;