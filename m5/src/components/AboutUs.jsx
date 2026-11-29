const equipo = [
    {nombre: "Aston", puesto: "Diseño de nivel"},
    {nombre: "Adriana", puesto: "Creación de UI"},
    {nombre: "Carlos", puesto: "Diseño de nivel, Programación"},
    {nombre: "Cecilia", puesto: "Programación"},
    {nombre: "Hector", puesto: "Programación"},
    {nombre: "Lara", puesto: "Programación"}
]

export default function AboutUs() {
  return (
    <section id="equipo" className="mx-auto md:min-h-screen max-w-5xl px-15 py-16 md:px-8">
      <h2 className="text-3xl text-texto font-bold uppercase">About us</h2>

      <ul className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap text-texto">
        {equipo.map((miembro) =>{
            return(
                <li key={miembro.nombre} className="border-l-4 border-primario-claro pl-4 sm:flex-1 sm:basis-52">
                    <strong className="block">{miembro.nombre}</strong>{miembro.puesto}
                </li>
            )           
        })}
      </ul>
    </section>
  )
}