import SearchBar from '../components/SearchBar'
import '../static/Home.css'

export default function Home() {
  return (
    <main className='homeMain'>
        <div className='homeTitle'>
          <h1 style={{textAlign: 'center'}}>Encontre seu novo <br />
          <strong style={{textDecoration: 'underline'}}>Livro</strong> favorito</h1>
          <SearchBar />
        </div>
      <div className="popular">

      </div>
    </main>
  )
}