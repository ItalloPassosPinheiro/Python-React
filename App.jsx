
import { useState } from 'react'
import './App.css'

function App() {

  const [Tabelab, setTabelab] = useState([

  ])

  const [nome, setNome] = useState("")

  function adicionar() {
    setTabelab([...Tabelab, { nome: nome }])
    setNome("")
  }

  return (
    <div className='principal'>

      <header>
        <div className='cardtitle'>
          <h1 className='title'>Lista de Nomes</h1>
        </div>
      </header>

      <div className='cadnome'>
        <input type='text' className='espaçonome' placeholder='Digite seu nome...' value={nome} onChange={(e) => setNome(e.target.value)}/>

        <button className='botão' onClick={adicionar}>
          <h2 className='txtbotão'>CADASTRAR</h2>
        </button>
      </div>

      <section className='tabela'>
        <table>
          <thead>
            <tr>
              <th>NOME</th>
            </tr>
          </thead>

          <tbody>
            {Tabelab.map((Tabela) =>
              <tr>
                <td>{Tabela.nome}</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

    </div>
  )
}

export default App
