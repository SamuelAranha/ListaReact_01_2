function Tarefas() {

    const tarefas = [
        "Estudar React",
        "Fazer exercicios",
        "Praticar código"
    ]

    return (
        <>
            <h1>Minhas tarefas hoje:</h1>

            <h1>1 - {tarefas[0]}</h1>
            <h1>2 - {tarefas[1]}</h1>
            <h1>3 - {tarefas[2]}</h1>
        </>
    )

}

export default Tarefas