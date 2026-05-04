"use client";

import {useContext} from "react";
import {ContadorContext} from "@/Context/ContatoContext";

export const ValorContadorGlobal = () => {
    const {contador} = useContext(ContadorContext);
    return(
        <div className="text-xl">
            <p>Valor do meu contador global: {contador} </p>
        </div>
    );
}