import { useEffect, useState } from 'react'
import './styles.css'
import api from '../../services/api'

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {
    async function carregarDados() {
      try {
        const response = await api.get('/clientes')
        setUsuarios(response.data)
      } catch (error) {
        console.error('Erro ao buscar dados dos usuários:', error)
      }
    }

    carregarDados()
  }, [])
  return(
    <section className='usuarios-page'>
      <div className='page-heading'>
        <p className='eyebrow'>SENAI BAHIA <span>·</span> DIRETÓRIO</p>
        <h1>Clientes</h1>
        <p>Consulte os clientes cadastrados no sistema.</p>
      </div>
      <ul className='client-list'>
        {usuarios.map(usuario => (
          <li className='client-item' key={usuario.email}>
            <span className='client-avatar' aria-hidden='true'>{usuario.nome?.charAt(0)?.toUpperCase()}</span>
            <div className='client-details'>
              <strong>{usuario.nome}</strong>
              <span>{usuario.email}</span>
            </div>
            <span className='client-phone'>{usuario.telefone}</span>
          </li>
        ))}
      </ul>
      {usuarios.length === 0 && <p className='empty-state'>Nenhum cliente cadastrado ainda.</p>}
    </section>

  )

}