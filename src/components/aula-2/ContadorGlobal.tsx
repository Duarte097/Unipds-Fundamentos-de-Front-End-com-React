"use client";

import {useContext, useState} from "react";
import {ContadorContext} from "@/Context/ContatoContext";
import {Button} from "@/components/aula-2/Button";

export const ContadorGlobal = () => {
    const {contador, setContador} = useContext(ContadorContext);
    const [coisa, setCoisa] = useState("");
    return(
        <div className="text-xl">
            <h2>Contador</h2>
            <p>Numero atual: {contador} </p>
            <div className="flex gap-x-4">
                <Button onClick={() => {setContador((c) => (c ?? 0) + 1)}}>
                    +1
                </Button>
                <Button onClick={() => {setContador((c) => (c ?? 0) + 3)}}>
                    +3
                </Button>
            </div>

            <div className="flex gap-x-2">
                <input className="px-4 py-1 border border-white-500" value={coisa} onChange={(e) => setCoisa(e.target.value)} />
                <Button onClick={() => {setCoisa("")}}>
                    Limpar
                </Button>

            </div>

        </div>
    );
}