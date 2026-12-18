import { useState, type FormEvent } from "react";

const services = [
  {
    number: "01",
    title: "Contabilidade",
    description:
      "Informação organizada e consistente, desde o tratamento documental à preparação e análise financeira.",
  },
  {
    number: "02",
    title: "Fiscalidade",
    description:
      "Acompanhamento das obrigações fiscais, dos prazos e do enquadramento da sua atividade.",
  },
  {
    number: "03",
    title: "Apoio à gestão",
    description:
      "Análise de resultados, indicadores, custos e margens para apoiar decisões mais informadas.",
  },
  {
    number: "04",
    title: "Empresários e independentes",
    description:
      "Acompanhamento ajustado à realidade de quem trabalha por conta própria e de cada atividade.",
  },
  {
    number: "05",
    title: "Salários e recursos humanos",
    description:
      "Processamento salarial e apoio nas principais tarefas administrativas relacionadas com os trabalhadores.",
  },
  {
    number: "06",
    title: "Serviços complementares",
    description:
      "Apoio administrativo e empresarial, definido de forma transparente e de acordo com cada necessidade.",
  },
];

const steps = [
  ["01", "Conhecer", "Ouvimos a sua atividade, os seus objetivos e os desafios do negócio."],
  ["02", "Diagnosticar e planear", "Definimos o acompanhamento, os procedimentos e as responsabilidades."],
  ["03", "Acompanhar", "Mantemos os serviços contratados e os prazos sob acompanhamento."],
  ["04", "Analisar", "Ajudamos a interpretar informação e indicadores para apoiar decisões."],
  ["05", "Melhorar", "Ajustamos o acompanhamento à medida que o seu negócio evolui."],
];

const audiences = [
  ["Microempresas", "Acompanhamento próximo e informação organizada, à medida de estruturas mais pequenas."],
  ["Pequenas e médias empresas", "Contabilidade, fiscalidade e apoio à gestão para consolidar processos e acompanhar resultados."],
  ["Empresários em nome individual", "Apoio claro e ajustado às obrigações e à realidade de cada atividade."],
  ["Profissionais independentes", "Enquadramento e acompanhamento fiscal para simplificar responsabilidades."],
];

const faqs = [
  {
    question: "A FERGUIMA acompanha empresas de qualquer dimensão?",
    answer:
      "Pretendemos acompanhar sobretudo micro, pequenas e médias empresas, empresários em nome individual e profissionais independentes. Cada situação será avaliada de acordo com a atividade e as necessidades de acompanhamento.",
  },
  {
    question: "Como posso pedir uma proposta?",
    answer:
      "O primeiro passo é partilhar connosco a sua atividade e as necessidades de acompanhamento. Depois dessa conversa, poderemos preparar uma proposta adequada ao serviço pretendido.",
  },
  {
    question: "Os serviços são iguais para todos os clientes?",
    answer:
      "Não. O acompanhamento, os procedimentos e os honorários são definidos de acordo com a realidade de cada negócio e apresentados previamente.",
  },
  {
    question: "Posso reunir com a FERGUIMA antes de contratar?",
    answer:
      "Sim. O primeiro contacto serve para conhecermos a sua situação, esclarecer questões iniciais e perceber se o nosso modelo de acompanhamento corresponde ao que procura.",
  },
  {
    question: "Como envio os documentos?",
    answer:
      "Os meios de envio e os procedimentos de comunicação serão definidos no início do acompanhamento. Está também prevista uma área reservada digital, após a sua implementação.",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fields = [
      ["Nome", formData.get("nome")],
      ["Email", formData.get("email")],
      ["Telefone", formData.get("telefone")],
      ["Empresa/atividade", formData.get("atividade")],
      ["Assunto", formData.get("assunto")],
      ["Mensagem", formData.get("mensagem")],
    ];
    const body = fields
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n\n");
    window.location.href = `mailto:?subject=${encodeURIComponent(String(formData.get("assunto") || "Contacto FERGUIMA"))}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="FERGUIMA — página inicial" onClick={closeMenu}>
          <img src="/logo-ferguima.jpeg" alt="FERGUIMA — Contabilidade & Gestão" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav id="main-navigation" className={menuOpen ? "main-nav is-open" : "main-nav"}>
          <a href="#sobre" onClick={closeMenu}>Sobre</a>
          <a href="#servicos" onClick={closeMenu}>Serviços</a>
          <a href="#metodo" onClick={closeMenu}>Método</a>
          <a href="#equipa" onClick={closeMenu}>Equipa</a>
          <a className="nav-contact" href="#contactos" onClick={closeMenu}>
            Vamos conversar <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span /> FERGUIMA · CONTABILIDADE &amp; GESTÃO</p>
            <h1>Mais clareza para cuidar do <em>seu negócio.</em></h1>
            <p className="hero-lede">
              A contabilidade é mais do que cumprir obrigações. É compreender o negócio,
              acompanhar decisões e preparar o futuro.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contactos">Fale connosco <ArrowIcon /></a>
              <a className="text-link" href="#servicos">Conheça os serviços</a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <p>Rigor no trabalho. Proximidade na relação.</p>
            </div>
          </div>
          <div className="hero-art" aria-label="Logótipo FERGUIMA sobre fundo azul-marinho">
            <div className="art-index">01 <span>—</span> 05</div>
            <img src="/logo-ferguima.jpeg" alt="" />
            <div className="art-caption"><span>CONTABILIDADE</span><span>GESTÃO</span><span>FISCALIDADE</span></div>
            <div className="art-seal">F<span>·</span>G</div>
          </div>
          <div className="hero-bottom">
            <span>ACOMPANHAMENTO PRÓXIMO</span>
            <span>INFORMAÇÃO FIÁVEL</span>
            <span>DECISÕES CONSCIENTES</span>
            <a href="#sobre" aria-label="Descer para conhecer a FERGUIMA">↓</a>
          </div>
        </section>

        <section className="intro section-wrap" id="sobre">
          <div className="section-kicker"><span>01</span> SOBRE A FERGUIMA</div>
          <div className="intro-content">
            <h2>Um parceiro próximo.<br /><em>Uma visão mais clara.</em></h2>
            <div className="intro-text">
              <p>
                A FERGUIMA nasce para prestar serviços de contabilidade, fiscalidade e
                apoio à gestão com uma relação próxima e personalizada.
              </p>
              <p>
                Queremos compreender a realidade de cada negócio e transformar informação
                contabilística e financeira em conhecimento útil para gerir com confiança.
              </p>
              <a className="text-link text-link-gold" href="#equipa">Conheça a FERGUIMA <ArrowIcon /></a>
            </div>
          </div>
          <div className="values-strip">
            <span>Rigor <i>·</i> Responsabilidade</span>
            <span>Proximidade <i>·</i> Personalização</span>
            <span>Inovação <i>·</i> Confiança</span>
          </div>
          <div className="mission-vision">
            <article>
              <span>A NOSSA MISSÃO</span>
              <p>
                Acompanhar empresas, empresários e profissionais independentes com rigor
                técnico, proximidade e responsabilidade, contribuindo para decisões mais
                informadas e negócios mais sustentáveis.
              </p>
            </article>
            <article>
              <span>A NOSSA VISÃO</span>
              <p>
                Ser uma referência de proximidade e confiança em contabilidade e gestão,
                reconhecida pela qualidade do acompanhamento e pela utilização inteligente
                da tecnologia ao serviço dos clientes.
              </p>
            </article>
          </div>
        </section>

        <section className="services-section" id="servicos">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <div className="section-kicker section-kicker-light"><span>02</span> O QUE FAZEMOS</div>
                <h2>Serviços pensados<br /><em>para a sua realidade.</em></h2>
              </div>
              <p>
                O acompanhamento é definido de acordo com a atividade, a dimensão e as
                necessidades de cada cliente.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <span className="card-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contactos" aria-label={`Fale connosco sobre ${service.title}`}>
                    <ArrowIcon />
                  </a>
                </article>
              ))}
            </div>
            <p className="services-footnote">
              Os serviços complementares e respetivas condições são apresentados previamente em proposta.
            </p>
          </div>
        </section>

        <section className="method-section section-wrap" id="metodo">
          <div className="section-kicker"><span>03</span> COMO TRABALHAMOS</div>
          <div className="method-heading">
            <h2>Ouvir primeiro.<br /><em>Acompanhar sempre.</em></h2>
            <p>
              Um bom acompanhamento começa por ouvir e compreender. Trabalhamos de forma
              estruturada, transparente e ajustada à realidade de cada cliente.
            </p>
          </div>
          <div className="steps-list">
            {steps.map(([number, title, description]) => (
              <article className="step" key={number}>
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="step-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="audience-section">
          <div className="section-wrap audience-layout">
            <div>
              <div className="section-kicker section-kicker-light"><span>04</span> PARA QUEM</div>
              <h2>Cada negócio<br />tem o seu <em>caminho.</em></h2>
              <p className="audience-lede">
                Ajustamos o acompanhamento à dimensão, ao setor e à fase de desenvolvimento
                de cada cliente.
              </p>
            </div>
            <div className="audience-list">
              {audiences.map(([title, description], index) => (
                <article className="audience-item" key={title}>
                  <span>0{index + 1}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                  <ArrowIcon />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="founder-section section-wrap" id="equipa">
          <div className="founder-mark" aria-hidden="true">
            <span>F</span><span>G</span>
            <div>FERGUIMA<br />CONTABILIDADE &amp; GESTÃO</div>
          </div>
          <div className="founder-copy">
            <div className="section-kicker"><span>05</span> A EQUIPA FERGUIMA</div>
            <p className="founder-role">DIREÇÃO FERGUIMA</p>
            <h2>Ana<br /><em>Fernandes.</em></h2>
            <p className="founder-title">Contabilista Certificada n.º 99242</p>
            <p>
              Sou licenciada em Contabilidade pelo Instituto Politécnico do Cávado e do Ave
              (IPCA) e Contabilista Certificada. Ao longo do meu percurso, tenho trabalhado
              nas áreas da contabilidade, fiscalidade, acompanhamento de empresas e apoio à gestão.
            </p>
            <p>
              Criei a FERGUIMA com a ambição de construir um projeto próprio, assente no rigor
              técnico, na proximidade e num acompanhamento verdadeiramente ajustado à realidade
              de cada cliente.
            </p>
            <p>
              Quero desenvolver uma empresa de referência, investindo em tecnologia e em
              processos que contribuam para a qualidade do serviço e a confiança dos clientes.
            </p>
          </div>
        </section>

        <section className="knowledge-section">
          <div className="section-wrap knowledge-layout">
            <div>
              <div className="section-kicker"><span>06</span> CONHECIMENTO &amp; ATUALIDADE</div>
              <h2>Informação útil.<br /><em>Decisões melhores.</em></h2>
            </div>
            <div className="knowledge-copy">
              <p>
                A informação fiscal, contabilística e empresarial está em constante evolução.
                Queremos partilhar explicações práticas, lembretes de obrigações e temas de
                gestão que ajudem a organizar melhor o seu negócio.
              </p>
              <div className="topic-list">
                <span>Fiscalidade e obrigações declarativas</span>
                <span>Contabilidade e relato financeiro</span>
                <span>Gestão, tesouraria e resultados</span>
                <span>Empreendedorismo e boas práticas</span>
              </div>
              <small>
                A informação publicada terá carácter geral e não substitui a análise da situação
                concreta de cada contribuinte ou empresa.
              </small>
            </div>
          </div>
        </section>

        <section className="careers-section section-wrap">
          <div className="careers-copy">
            <div className="section-kicker"><span>07</span> TRABALHE CONNOSCO</div>
            <h2>Vamos crescer<br /><em>com as pessoas certas.</em></h2>
            <p>
              Queremos criar uma equipa que partilhe a nossa forma de trabalhar: com rigor,
              responsabilidade, proximidade e vontade de evoluir.
            </p>
            <p className="careers-status">Neste momento, não temos processos de recrutamento em aberto.</p>
            <a className="text-link text-link-gold" href="#contactos">Manifeste o seu interesse <ArrowIcon /></a>
          </div>
          <div className="careers-aside">
            <span className="careers-star">✳</span>
            <p>Rigor no trabalho.<br />Espírito de equipa.<br /><em>Vontade de evoluir.</em></p>
            <span className="careers-aside-label">UMA EQUIPA EM CONSTRUÇÃO</span>
          </div>
        </section>

        <section className="faq-section">
          <div className="section-wrap faq-layout">
            <div>
              <div className="section-kicker section-kicker-light"><span>08</span> PERGUNTAS FREQUENTES</div>
              <h2>O que precisa<br />de <em>saber.</em></h2>
              <p>Não encontra a resposta? Fale connosco e teremos todo o gosto em ajudar.</p>
              <a className="button button-outline" href="#contactos">Entre em contacto <ArrowIcon /></a>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}<span>+</span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contactos">
          <div className="section-kicker"><span>09</span> CONTACTOS</div>
          <div className="contact-layout">
            <div>
              <h2>Vamos falar<br />do <em>seu negócio.</em></h2>
              <p>
                Estamos disponíveis para conhecer a sua atividade, ouvir as suas necessidades
                e perceber como a FERGUIMA poderá contribuir.
              </p>
              <p className="contact-note">
                Os dados de morada, telefone, email e horário serão divulgados assim que estiverem confirmados.
              </p>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label>
                Nome
                <input autoComplete="name" name="nome" required />
              </label>
              <div className="form-row">
                <label>
                  Email
                  <input autoComplete="email" name="email" type="email" required />
                </label>
                <label>
                  Telefone <span>(opcional)</span>
                  <input autoComplete="tel" name="telefone" type="tel" />
                </label>
              </div>
              <label>
                Empresa ou atividade
                <input autoComplete="organization" name="atividade" />
              </label>
              <label>
                Assunto
                <input name="assunto" required />
              </label>
              <label>
                Mensagem
                <textarea name="mensagem" rows={4} required />
              </label>
              <button className="button button-dark" type="submit">Preparar mensagem <ArrowIcon /></button>
              <small>
                O formulário prepara um email no seu dispositivo; não guarda nem envia os seus
                dados. Antes da publicação, será necessário configurar o endereço de email da FERGUIMA.
              </small>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#inicio">FERGUIMA<span>CONTABILIDADE &amp; GESTÃO</span></a>
        <p>Rigor no trabalho. Proximidade na relação.</p>
        <a href="#inicio" className="back-top">VOLTAR AO INÍCIO ↑</a>
        <small>© {new Date().getFullYear()} FERGUIMA. Todos os direitos reservados.</small>
      </footer>
    </>
  );
}

export default App;
