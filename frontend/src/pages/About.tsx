import '../static/About.css'

export default function About() {
    return (
        <main className='aboutContent'>
            <h1>Sobre o projeto:</h1>
            <p>Um buscador de livros que consulta uma API externa. Feito com
                <strong> <a href='https://flask.palletsprojects.com' target='_blank'>Flask</a>, <a href="https://vite.dev" target='_blank'>ReactTs + Vite</a> e <a href="https://developers.google.com/books" target='_blank'>Google Books API</a></strong></p>
            <h2>Feito por:</h2>
            <p>Davi Nascimento, estudante de programação por conta própria.
                    Fiz o projeto para dar introdução ao estudo do consumo de API's</p>
            <h2>Contato:</h2>
            <strong><a href="https://github.com/DaviNascimento2010">Github</a> <a href="https://instagram.com/dllsilvaa_">Instagram</a></strong>
        </main>
    )
}