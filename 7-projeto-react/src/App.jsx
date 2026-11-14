import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'

const areas = [
  {
    number: '01',
    title: 'Tecnologia',
    description: 'Desenvolva habilidades para criar, inovar e transformar o futuro digital.',
  },
  {
    number: '02',
    title: 'Indústria',
    description: 'Aprenda na prática com conhecimentos que movem a indústria.',
  },
  {
    number: '03',
    title: 'Gestão',
    description: 'Prepare-se para liderar projetos, equipes e novas ideias.',
  },
]

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero" id="inicio">
          <div className="hero__content">
            <p className="eyebrow"><span /> Educação que transforma</p>
            <h1>Seu próximo passo começa <span>com conhecimento.</span></h1>
            <p className="hero__description">
              Aprenda fazendo, desenvolva seu talento e prepare-se para os
              desafios do mercado de trabalho com o SENAI Bahia.
            </p>
            <a className="button button--primary" href="#formacao">
              Conheça nossas áreas <span aria-hidden="true">→</span>
            </a>
            <div className="hero__note">
              <span className="hero__note-mark" aria-hidden="true">S</span>
              <span>Conhecimento que abre caminhos.</span>
            </div>
          </div>

          <div className="hero__visual" aria-label="Formação para o futuro">
            <div className="visual-orbit visual-orbit--outer" />
            <div className="visual-orbit visual-orbit--inner" />
            <div className="visual-center">
              <span className="visual-center__spark" aria-hidden="true">✦</span>
              <span className="visual-center__label">FUTURO</span>
              <span className="visual-center__word">em construção</span>
            </div>
            <div className="visual-card visual-card--top">
              <span className="visual-card__icon" aria-hidden="true">↗</span>
              <span><strong>Aprendizado</strong><small>que vira oportunidade</small></span>
            </div>
            <div className="visual-card visual-card--bottom">
              <span className="visual-card__dot" />
              <span><strong>Na prática</strong><small>do seu jeito, no seu tempo</small></span>
            </div>
            <span className="visual-caption">SENAI <span>·</span> BAHIA</span>
          </div>
        </section>

        <section className="intro" aria-label="Nossa proposta">
          <p>O futuro não espera.</p>
          <h2>Aprenda hoje. <span>Transforme amanhã.</span></h2>
          <span className="intro__line" />
        </section>

        <section className="areas section-wrap" id="formacao">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> Seu caminho começa aqui</p>
              <h2>Conhecimento para <span>ir mais longe.</span></h2>
            </div>
            <p className="section-heading__text">
              Explore possibilidades, descubra seus interesses e encontre a
              formação que combina com os seus planos.
            </p>
          </div>

          <div className="area-grid">
            {areas.map((area) => (
              <article className="area-card" key={area.number}>
                <span className="area-card__number">{area.number}</span>
                <div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>
                <a href="#contato" aria-label={`Saiba mais sobre ${area.title}`}>
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="callout" id="contato">
          <div className="callout__inner">
            <div>
              <p className="eyebrow"><span /> O seu futuro começa agora</p>
              <h2>Pronto para dar o <span>próximo passo?</span></h2>
            </div>
            <a className="button button--light" href="https://www.senaibahia.com.br/">
              Acesse o SENAI Bahia <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App
