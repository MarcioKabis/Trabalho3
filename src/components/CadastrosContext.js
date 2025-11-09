import React,{ createContext,useState} from "react";

export const CadastrosContext = createContext();

export const CadastrosProvider = ({ children }) => {
    const [listaDeCadastros, setListaDeCadastros] = useState([]);

    const adicionarCadastro = (cadastro) => {
        setListaDeCadastros((prev) => [...prev, cadastro]);
    };

    return (
       <CadastrosContext.Provider value={{listaDeCadastros,adicionarCadastro}}>
         {children}
       </CadastrosContext.Provider>
    );
};