import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import '../static/Home.css'
import { fetchApi } from '../api'
import { Card, type Book } from '../components/Card'

export default function Home() {
  const [text, setText] = useState('')
  const [books, setBooks] = useState<Book[]>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value)
  }



  const handleClick = async () => {
    try {
      const response = await fetchApi('/', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({query: text})
      })
      setBooks(response)
    } catch (err) {
      throw(err)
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
          {books.map((book) => {
            return(
              <Card key={book.id} image={book.image} title={book.title} />
            )
            })}
      </div>
    </main>
  )
}