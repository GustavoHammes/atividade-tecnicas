import mongoose, { Schema, Document } from 'mongoose';

// --- 1. Interface e Schema de PEOPLE (Pessoas) ---
interface IPerson extends Document {
    name: string;
    email?: string;
}

const PersonSchema = new Schema({
    // REQUISITO: "name" não pode repetir
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email: { type: String }
});

// --- 2. Interface e Schema de CARS (Carros) ---
interface ICar extends Omit<Document, 'model'> {
    model: string;
    plate?: string;
    owner?: mongoose.Types.ObjectId; // Referência a uma pessoa (opcional para lógica CarByPerson)
}

const CarSchema = new Schema({
    // REQUISITO: "model" não pode repetir
    model: {
        type: String,
        required: true,
        unique: true
    },
    plate: { type: String },
    owner: { type: Schema.Types.ObjectId, ref: 'Person' }
});

// --- 3. Interface e Schema de PHONES (Telefones) ---
interface IPhone extends Document {
    number: string;
    owner?: mongoose.Types.ObjectId;
}

const PhoneSchema = new Schema({
    // REQUISITO: "number" deve ter exatamente 11 dígitos numéricos
    number: {
        type: String,
        required: true,
        // Validação via Regex (apenas números, exatamente 11 caracteres)
        match: [/^[0-9]{11}$/, 'O número deve ter exatamente 11 dígitos numéricos.']
    },
    owner: { type: Schema.Types.ObjectId, ref: 'Person' }
});

// Criando os Models
const Person = mongoose.model<IPerson>('Person', PersonSchema);
const Car = mongoose.model<ICar>('Car', CarSchema);
const Phone = mongoose.model<IPhone>('Phone', PhoneSchema);

// Exportando tudo junto
export { Person, Car, Phone };