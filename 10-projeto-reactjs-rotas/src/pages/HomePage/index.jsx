import './styles.css'

export default function HomePage() {
    return (
        <section className="home-page">
            <div className="home-content">
                <h1>Bem-vindo à Contabilidade Simples!</h1>

                <p>
                    Oferecemos soluções contábeis claras, práticas e próximas da sua realidade.
                </p>
            </div>
            <div className="home-accent" aria-hidden="true" />
        </section>
    );
}
