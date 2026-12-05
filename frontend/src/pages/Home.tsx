import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import '../static/Home.css'
import { fetchApi } from '../api'

export default function Home() {
  const [text, setText] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value)
  }

  const handleClick = async () => {
    try {
      await fetchApi('/', {
        method: 'POST',
        body: JSON.stringify({query: text})
      })
    } catch {

    }
  }

  return (
    <main className='homeMain'>
        <div className='homeTitle'>
          <h1 style={{textAlign: 'center'}}>Encontre seu novo <br />
          <strong style={{textDecoration: 'underline'}}>Livro</strong> favorito</h1>
          <SearchBar value={text} onChange={handleChange} onClick={handleClick}/>
        </div>
      <div className="popular">
          {text}
      </div>
    </main>
  )
}