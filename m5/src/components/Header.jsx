import logo from '../assets/img/CubosMayanos.png'
import wave from '../assets/img/wave.svg'
import ThemeButton from './ThemeButton'

export default function Header() {
  return (
    <header>
      <div className="flex flex-col items-center gap-4 py-4 px-5 bg-primario md:flex-row md:justify-between md:px-8">
        <img className="h-12 w-auto" src={logo} alt="Cubos Mayanos" />
        <nav className="flex flex-wrap justify-center gap-6">
          <a className="font-bold uppercase text-blanco hover:text-niebla focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-niebla hover:text-secundario-claro" href="#desarrollo">Development update</a>
          <a className="font-bold uppercase text-blanco hover:text-niebla focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-niebla hover:text-secundario-claro" href="#equipo">About us</a>
        </nav>
        <div className='flex flex-col gap-5 md:flex-row'>
          <ThemeButton/>
          <button type="button" className="py-3 px-5 bg-primario-suave text-primario font-bold rounded-md cursor-pointer shadow-primario-claro shadow-b duration-150 hover:translate-y-0.5 hover:shadow-b-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secundario-claro">Add to wishlist!</button>
        </div>
      </div>
      <div>
        <img src={wave} className='w-full h-auto'/>
      </div>
    </header>
  )
}