import {FC} from "react";

type MeuNomeProps = {name?: string; age?: number; birthdate: Date }
export const MeuNome: FC<MeuNomeProps> = ({name, age, birthdate}) => (
    <p>
        O meu nome é {name}, tenho {age} anos por que nasci no dia {" "}
        {birthdate.toLocaleDateString("pt-BR")}
    </p>
);