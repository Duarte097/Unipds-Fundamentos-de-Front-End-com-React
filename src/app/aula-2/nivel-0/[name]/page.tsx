import {MeuNome} from '../../../../components/aula-2/MeuNome';
import {Hobbies} from '../../../../components/aula-2/Hobbies';
import {Imagem} from "../../../../components/aula-2/Imagem";
import Link from "next/link";

type PageProps = {
    params: Promise <{
        name: string;
    }>
};

const Page = async ({params}: PageProps) => {
    const  {name} = await params;
    return (
       <div className="grid gap-y-4">
         <MeuNome name={name} age={28} birthdate={new Date(1997, 11, 22)} />
           <Hobbies />
           <div>
               <p>Gosto de:</p>
               <Imagem/>
           </div>
           <Link className="underline" href="/nivel-0">
               Voltar
           </Link>
       </div>
    )
};

export default Page;