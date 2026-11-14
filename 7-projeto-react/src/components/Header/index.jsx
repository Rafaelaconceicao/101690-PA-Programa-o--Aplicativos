import './styles.css'

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="SENAI Bahia - início">
        <span className="brand__symbol" aria-hidden="true">S</span>
        <span className="brand__name">
          <strong>SENAI</strong>
          <small>BAHIA</small>
        </span>
      </a>
      <nav className="site-nav" aria-label="Navegação principal">
        <a href="#inicio">Início</a>
        <a href="#formacao">Áreas de formação</a>
        <a className="site-nav__cta" href="#contato">Saiba mais <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  )
}