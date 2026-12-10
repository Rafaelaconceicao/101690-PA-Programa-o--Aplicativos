import { useState } from 'react'
import api from "../../services/api";
// Ajuste o caminho conforme a estrutura do seu projeto
import './styles.css'

export default function CadastrarPage() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function cadastrarCliente(event) {
    event.preventDefault()
    setMensagem('')
    setErro('') // Corrigido de setErrorHandler para setErro
    setCarregando(true)

    try {
      await api.post('/usuarios', { nome, email, telefone })
      
      setNome('')
      setEmail('')
      setTelefone('')
      setMensagem('Cliente cadastrado com sucesso!') // Adicionado texto de sucesso
    } catch (error) {
      console.error('Erro ao cadastrar usuário:', error)
      setErro('Não foi possível cadastrar no momento.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <section className='cadastro-page'>
      <div className='page-heading'>
        <p className='eyebrow'>CLIENTES <span>·</span> NOVO CADASTRO</p>
      <h1>Cadastrar Cliente</h1>
      <p>Preencha os campos abaixo:</p>
      </div>

      {/* Exibição das mensagens de feedback */}
      {mensagem && <p className="sucesso">{mensagem}</p>}
      {erro && <p className="erro">{erro}</p>}

      <form className='client-form' onSubmit={cadastrarCliente}>
        <label htmlFor="nome">Nome completo</label>
        <input
          type="text"
          id="nome"
          onChange={(event) => setNome(event.target.value)}
          placeholder="Ex.: Ana Silva"
          required
          value={nome}
        />

        <label htmlFor="email">E-mail</label>
        <input
          type="email"
          id="email"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Ex.: ana@email.com"
          required
          value={email}
        />

        <label htmlFor="telefone">Telefone</label>
        <input
          type="tel" // Corrigido de "telefone" para "tel"
          id="telefone"
          onChange={(event) => setTelefone(event.target.value)}
          placeholder="Ex.: 71 98754-4785"
          required
          value={telefone}
        />

        <button type="submit" disabled={carregando}>
          {carregando ? 'Cadastrando...' : 'Cadastrar'}
        </button>
      </form>
    </section>
  )
}
