"use client";

import {useEffect, useState} from "react";
import {Button} from "../../../components/aula-2/Button";

export const Contador = () => {
    const [contador, setContador] = useState(0);
    const [coisa, setCoisa] = useState("");

    useEffect (() => {
        console.log("State: contador atualizado!");
    },[contador]);

    useEffect (() => {
        console.log("State: coisa atualizado!");
    },[coisa]);

    return (
        <div className="text-xl">
            <h2>Contador</h2>
            <p>Numero atual: {contador} </p>
            <div className="flex gap-x-4 ">
                <Button onClick={() => {setContador((c) => c + 1)}}>
                    +1
                </Button>
                <Button onClick={() => {setContador((c) => c + 3)}}>
                    +3
                </Button>
            </div>

            <div className="flex gap-x-2 ">
                <input className="px-4 py-1 border border-white-500" value={coisa} onChange={(e) => setCoisa(e.target.value)} />
                <Button onClick={() => {setCoisa("")}}>
                    Limpar
                </Button>

            </div>

        </div>
    );
}