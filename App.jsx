import { useState } from 'react'
import './App.css'

function App(){


  const [Tabelab, setTabelab] =useState([
    {Posicao:1, nome:"Vasco da Gama", pontos:67},
    {Posicao:2, nome:"Barcelona", pontos:65},
    {Posicao:3, nome:"Ibis", pontos:64},
    {Posicao:4, nome:"Palmeiras", pontos:60},
    {Posicao:5, nome:"Real Madruga", pontos:57}
  ]);

  return(

    <body>

      
      <div class='principal'>

      <header>
        <h1>Tabela do brasileirão</h1>
      </header>


      </div>

      <section className='tabela'>
          <table>
              <tr>
                <th>Posição</th>
                <th>Nome</th>
                <th>Pontos</th>
              </tr>

              <tbody>
                {Tabelab.map((Tabela)=>
                <tr key={Tabela.Posicao}>
                    <td>{Tabela.Posicao}</td>
                    <td>{Tabela.nome}</td>
                    <td>{Tabela.pontos}</td>

                </tr>
                )}
              </tbody>
          </table>
      </section>
      

    </body>
    

  )
}

export default App;