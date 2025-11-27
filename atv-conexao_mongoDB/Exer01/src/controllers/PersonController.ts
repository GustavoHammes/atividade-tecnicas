import { Request, Response } from 'express';
import { Person } from '../models'; // Importa do index.ts

class PersonController {
    public async create(req: Request, res: Response): Promise<Response> {
        try {
            const { name, email } = req.body;
            // O create do Mongoose vai disparar erro se o nome já existir (unique)
            const person = await Person.create({ name, email });
            return res.json(person);
        } catch (error: any) {
            // Tratamento de erro para duplicidade (código 11000 no Mongo)
            if (error.code === 11000) {
                return res.status(400).json({ error: "Nome já cadastrado (Campo único)." });
            }
            return res.status(500).json({ error: error.message });
        }
    }

    public async list(_: Request, res: Response): Promise<Response> {
        const people = await Person.find();
        return res.json(people);
    }
}

export default new PersonController();