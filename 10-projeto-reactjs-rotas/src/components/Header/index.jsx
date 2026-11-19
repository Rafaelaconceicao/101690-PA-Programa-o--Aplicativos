import { Link, NavLink } from 'react-router-dom'
import './styles.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link className="brand" to="/">
          <span className="brand-mark">CS</span>
          <span>Contabilidade Simples</span>
        </Link>

        <nav className="nav" aria-label="Navegação principal">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/servicos">Serviços</NavLink>
          <NavLink to="/sobrenos">Sobre nós</NavLink>
          <NavLink to="/cadastro">Cadastro</NavLink>
        </nav>
      </div>
    </header>
  )
}
