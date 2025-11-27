import mongoose, { Schema, Document } from 'mongoose';

// --- 1. Subdocumento: DISTRICT (Bairro) ---
export interface IDistrict extends Document {
    name: string;
}
const DistrictSchema = new Schema({
    name: { type: String, required: true }
});

// --- 2. Subdocumento: CITY (Cidade) ---
export interface ICity extends Document {
    name: string;
    districts: IDistrict[]; // Array de bairros
}
const CitySchema = new Schema({
    name: { type: String, required: true },
    districts: [DistrictSchema] // Aninhamento de Bairros
});

// --- 3. Documento Principal: STATE (Estado) ---
export interface IState extends Document {
    name: string;
    cities: ICity[]; // Array de cidades
}
const StateSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true // Requisito: Nome do Estado não pode repetir
    },
    cities: [CitySchema] // Aninhamento de Cidades
});

// Exportamos apenas o Model do STATE, pois ele contém tudo
const State = mongoose.model<IState>('State', StateSchema);

export { State };