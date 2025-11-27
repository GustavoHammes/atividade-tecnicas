import { Request, Response } from 'express';
import { Car } from '../models';

class CarByPersonController {
    // Busca carros pelo ID da pessoa (owner)
    public async list(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params; // ID da pessoa
            const cars = await Car.find({ owner: id });
            return res.json(cars);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }
}

export default new CarByPersonController();