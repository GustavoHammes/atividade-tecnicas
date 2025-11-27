import { Request, Response } from 'express';
import { State } from '../models';

class StateController {
    // Criar um novo Estado
    public async create(req: Request, res: Response): Promise<Response> {
        try {
            const { name } = req.body;
            const state = await State.create({ name });
            return res.json(state);
        } catch (error: any) {
            // Tratamento de erro para nome duplicado (código 11000)
            if (error.code === 11000) {
                return res.status(400).json({ error: "Estado já cadastrado." });
            }
            return res.status(500).json({ error: error.message });
        }
    }

    // Listar todos os Estados (e suas cidades/bairros embutidos)
    public async list(_: Request, res: Response): Promise<Response> {
        try {
            const states = await State.find();
            return res.json(states);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }
}

export default new StateController();