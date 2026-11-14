import './styles.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#inicio">
        <span className="footer-brand__symbol" aria-hidden="true">S</span>
        <span><strong>SENAI</strong><small>BAHIA</small></span>
      </a>
      <p>© {new Date().getFullYear()} SENAI Bahia. Conhecimento que abre caminhos.</p>
      <a className="footer-top" href="#inicio">Voltar ao topo <span aria-hidden="true">↑</span></a>
    </footer>
  )
}
