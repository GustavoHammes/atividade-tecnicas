import { Request, Response } from 'express';
import { Phone } from '../models';

class PhoneController {
    public async create(req: Request, res: Response): Promise<Response> {
        try {
            const { number } = req.body;
            const phone = await Phone.create({ number });
            return res.json(phone);
        } catch (error: any) {
            // Erro de validação do Mongoose (Regex falhou)
            return res.status(400).json({ error: error.message });
        }
    }
}

export default new PhoneController();