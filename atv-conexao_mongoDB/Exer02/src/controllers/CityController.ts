import { Request, Response } from 'express';
import { State } from '../models';

class CityController {
    // Adiciona Cidade em um Estado
    public async addCity(req: Request, res: Response): Promise<Response> {
        try {
            const { stateId } = req.params;
            const { name } = req.body;

            const state = await State.findById(stateId);
            if (!state) return res.status(404).json({ error: "Estado não encontrado" });

            // Adiciona a cidade ao array (subdocumento)
            state.cities.push({ name, districts: [] } as any);
            await state.save();

            return res.json(state);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }

    // Lista Cidades de um Estado
    public async listCities(req: Request, res: Response): Promise<Response> {
        try {
            const { stateId } = req.params;
            const state = await State.findById(stateId);
            if (!state) return res.status(404).json({ error: "Estado não encontrado" });

            return res.json(state.cities);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }
}

export default new CityController();