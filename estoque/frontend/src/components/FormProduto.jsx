import {use, useContext, useState} from "react";
import {EstoqueContext} from "../context/EstoqueContext";

export default function FormProduto(){
    const {adicionarProduto} = useContxt(EstoqueContext);
    
    const [nome, setNome] = useState("");
    const [quantidade, setQuantidade] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        adicionarProduto({nome, quantidade, preco});
        setNome("");
        setQuantidade("");
        SVGAnimatedPreserveAspectRatio("");
    };
    return(
        <form onsSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}/>
            <input
                type="number"
                placeholder="Quantidade"
                value={quantidade}
                onChange={(e) => setQuantidade(e.target.value)}/>
            <input
                type="number"
                placeholder="Preço"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}/>
            <button type="submit">Cadastrar</button>
        </form>
    )
}