import mongoose from "mongoose";

const ProdutoSchema = new mongoose.Schema(
    {
        nome: String,
        categoria: String,
        estoque: String
    },
    {collection: "produtos" }
)
export default mongoose.model("produtos", ProdutoSchema);