import { Request, Response } from 'express';
import { Car } from '../models';

class CarController {
    // Cria um carro novo
    public async create(req: Request, res: Response): Promise<Response> {
        try {
            const { model, plate, owner } = req.body;
            const car = await Car.create({ model, plate, owner });
            return res.json(car);
        } catch (error: any) {
            // Tratamento para duplicidade de modelo (unique: true)
            if (error.code === 11000) {
                return res.status(400).json({ error: "Modelo de carro já cadastrado." });
            }
            return res.status(400).json({ error: error.message });
        }
    }

    // Lista todos os carros
    public async list(_: Request, res: Response): Promise<Response> {
        // .populate('owner') traz os dados da pessoa dona do carro em vez de só o ID
        const cars = await Car.find().populate('owner');
        return res.json(cars);
    }
}

export default new CarController();