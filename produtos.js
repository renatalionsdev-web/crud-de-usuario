import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import produtos from "./mercado.js";

dotenv.config();
const app = express();
const PORT = 8080;
app.use(express.json());

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Conectado ao MongoDB");
    }catch (error) {
        console.log("Deu erro ao conectar com o MongoDB ", error);
    }
};

connectDB();

app.post("/produtos", async (req, res) => {
    try {
        const novoProduto = await produtos.create(req.body);
        res.json(novoProduto);
    } catch (error) {
        res.json({error: error.message})
    }
})

app.get("/produtos", async (req, res) => {
    try {
        const produto = await produtos.find();
        res.json(produtos);
    } catch (error) {
        res.json({error: error.message})
    }
})

app.delete("/produtos/:id", async (req, res) => {
    try {
        const produtoDeletado = await produtos.findByIdAndDelete(req.params.id)
        res.json(produtoDeletado);
    } catch (error) {
        res.json({ error: error.message});
    }
})

app.put("/produtos/:id", async (req, res) => {
    try {
        const produtoAtualizado = await produtos.findByIdAndUpdate(
            req.params.id,
            req.body
        );
        res.json(usuarioAtualizado);
    } catch (error) {
        res.json ({ error: error.message})
    }
})



app.listen(PORT, () => console.log("Servidor esta on, Porta: ", PORT));