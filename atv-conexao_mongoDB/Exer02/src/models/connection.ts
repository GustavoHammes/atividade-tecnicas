import mongoose from 'mongoose';

const uri = "mongodb://127.0.0.1:27017/bdexer02";

export default function connect() {
    mongoose.connect(uri)
        .then(() => console.log("Conectado ao MongoDB [bdexer02]"))
        .catch((err) => console.error("Erro ao conectar:", err));
}