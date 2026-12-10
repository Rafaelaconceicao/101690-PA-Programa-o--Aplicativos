import './styles.css'
import paginanaoencontrada from '../../assets/Pagina-nao-encontrada.jpg'

export default function PaginaNaoEncontrada() {
    return (
        <section className='not-found-page'>
            <h1>Página não encontrada</h1>
            <p>Não encontramos o endereço que você está procurando.</p>
            <img src={paginanaoencontrada} alt="Página não encontrada" />
        </section>
    )
}