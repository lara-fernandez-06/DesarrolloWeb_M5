import waveFooter from '../assets/img/wave-footer.svg'

export default function Footer() {
  return (
    <div>
        <img src={waveFooter} alt="" className="block h-12 w-full" />
        <footer className="flex flex-col items-center gap-4 bg-primario px-5 py-6 text-sobre-primario md:flex-row md:justify-between md:px-8 text-blanco">
            <p className="font-bold uppercase">Cubos Mayanos</p>
            <nav className="flex flex-wrap justify-center gap-6 ">
                <a className="hover:text-secundario-claro" href="#info">Info</a>
                <a className="hover:text-secundario-claro" href="#equipo">About us</a>
            </nav>

            <p className="text-sm">© 2026 Cubos Mayanos</p>
        </footer>
    </div>
    
  )
}