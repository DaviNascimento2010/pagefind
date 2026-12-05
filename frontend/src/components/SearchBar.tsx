import { IoSearch } from "react-icons/io5";
import '../static/Home.css'

export default function SearchBar() {
  return (
    <div style={{
      minHeight: '35px',
      display: 'flex',
      flex: 1,
      width: '40%',
      alignItems: 'center',
      borderRadius: '25px',
      backgroundColor: '#ece9f4',
      padding: '8px',
      paddingLeft: '22px',
      gap: 8,
      boxShadow: '0 0px 5px 5px #bd0db715',
      position: 'absolute',
      top: '90%',
    }}>
      <IoSearch size={25} color='#560a54'/>
      <input style={{
        flex: 1,
        backgroundColor: 'inherit'
        }}
        type="text" 
        id="search" 
        placeholder="Pesquise um livro..."
        />

      <button className="submitBtn">Pesquisar</button>
    </div>
  )
}