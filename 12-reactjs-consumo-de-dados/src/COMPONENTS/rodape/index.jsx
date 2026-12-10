import './styles.css';

export default function Rodape() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className='site-footer'>
      <p>&copy; {anoAtual} SENAI Bahia</p>
      <p>Gestão de clientes</p>
    </footer>
  );
}
