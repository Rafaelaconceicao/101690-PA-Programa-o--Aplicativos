import './styles.css'

export default function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Contabilidade Simples</p>
      <p>Todos os direitos reservados.</p>
    </footer>
  )
}
