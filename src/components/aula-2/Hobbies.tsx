const hobbies = ['Motociclismo', 'Esportes', 'Video Games']

export const Hobbies = () => {
    const [hobbyPreferido, ...outrosHobbies] = hobbies;

    const novoHobbies = ["Festas", "Tomar Cerveja"];
    const meusHobbies = [...outrosHobbies, ...novoHobbies];

    return (
        <>
            <p>Estes são os meu hobbies:</p>
            <ul className="list-disc pl-10">
                <li className="font-bold ">{hobbyPreferido}</li>
                {meusHobbies.map((meusHobbies, i) => (
                    <li key={`hobby-${i}`}>{meusHobbies}</li>
                ))}
            </ul>
        </>
    );
}