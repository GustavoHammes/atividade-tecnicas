import { Request, Response } from 'express';
import { State } from '../models';

class DistrictController {
    // Adiciona Bairro em uma Cidade de um Estado
    public async addDistrict(req: Request, res: Response): Promise<Response> {
        try {
            const { stateId, cityId } = req.params;
            const { name } = req.body;

            const state = await State.findById(stateId);
            if (!state) return res.status(404).json({ error: "Estado não encontrado" });

            // Encontra a cidade específica pelo ID
            const city = state.cities.find((c: any) => c._id.toString() === cityId);
            if (!city) return res.status(404).json({ error: "Cidade não encontrada" });

            // Adiciona o bairro
            city.districts.push({ name } as any);
            await state.save();

            return res.json(state);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }

    // Lista Bairros de uma Cidade
    public async listDistricts(req: Request, res: Response): Promise<Response> {
        try {
            const { stateId, cityId } = req.params;
            const state = await State.findById(stateId);
            if (!state) return res.status(404).json({ error: "Estado não encontrado" });

            const city = state.cities.find((c: any) => c._id.toString() === cityId);
            if (!city) return res.status(404).json({ error: "Cidade não encontrada" });

            return res.json(city.districts);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }
}

export default new DistrictController();