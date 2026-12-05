import logo from '../assets/logo.png'

export function Navbar() {
  return (
    <header>
      <div style={{display: "flex"}}>
        <a href="/" className="home">
          <img src={logo} width={200} height={70} alt="Livro aberto" />
        </a>
      </div>
    </header>
  )
}