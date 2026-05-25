import {EstoqueProvider} from "./context/EstoqueContext";
import FormProduto from "./context/EEstoqueContext";
import TabelaProdutos from "./context/EstoqueContext";

export default function App(){
    return(
        <EstoqueProvider>
            <h1>Controle de Estoque</h1>
            <formProduto/>
            <TabelaProdutos/>
        </EstoqueProvider>
    )
}