import { Link } from 'react-router-dom'
import './styles.css'

export default function HomePage() {

    return (
                <section className='home-page'>
                    <p className='eyebrow'>SENAI BAHIA <span>·</span> PAINEL DE GESTÃO</p>
                    <h1>Gestão de clientes<span className='title-period'>.</span></h1>
                    <p className='home-description'>Uma forma simples e organizada de acompanhar seus clientes.</p>
                    <div className='home-actions'>
                        <Link className='primary-link' to='/cadastrar'>Cadastrar cliente <span aria-hidden='true'>↗</span></Link>
                        <Link className='secondary-link' to='/clientes'>Ver clientes</Link>
                    </div>
                    <div className='home-note'><span className='status-dot' /> Tudo em um só lugar</div>
                </section>
    )
}