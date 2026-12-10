import { Link, NavLink } from 'react-router-dom';
import './styles.css';

export default function Cabecalho() {
  return (
    <header className='site-header'>
      <Link className='brand' to='/'>
        <span className='brand-mark' aria-hidden='true'>S</span>
        <span>Gestão <strong>SENAI</strong></span>
      </Link>

      <nav className='main-nav' aria-label='Navegação principal'>
        <NavLink to='/cadastrar'>Cadastrar</NavLink>
        <NavLink to='/clientes'>Clientes</NavLink>
      </nav>
    </header>
  );
}
