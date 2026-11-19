import { useState } from 'react'
import './styles.css'

export default function CadastroCliente() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [documento, setDocumento] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Cliente ${nome} cadastrado com sucesso!`);
    setNome('');
    setEmail('');
    setTelefone('');
    setDocumento('');
  }

  return (
    <section className="page cadastro-page">
      <h1>Cadastro de Cliente</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome ou Empresa:</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <div>
          <label>CPF ou CNPJ:</label>
          <input
            type="text"
            value={documento}
            onChange={(e) => setDocumento(e.target.value)}
            required
          />
        </div>

        <div>
          <label>E-mail:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Telefone:</label>
          <input
            type="tel"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required
          />
        </div>

        <button type="submit">Cadastrar</button>
      </form>
    </section>
  );
}
