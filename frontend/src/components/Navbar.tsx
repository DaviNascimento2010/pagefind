import logo from '../assets/logo.png'

export function Navbar() {
  return (
    <header style={{display: 'flex', justifyContent: 'center'}}>
      <nav className="nav">
        <div>
          <a href="/" className="home">
            <img src={logo} width={200} height={70} alt="Livro aberto" />
          </a>
        </div>
        <div className='navLinks'>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/about">Sobre</a>
            </li>
            <li>
              <a href="#">Favoritos</a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}