import { useEffect, useState, type FormEvent } from "react";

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
  ["01", "Conhecer", "Ouvimos a sua atividade, os seus objetivos e os desafios do negócio.", "/method-conhecer.svg"],
  ["02", "Diagnosticar e planear", "Definimos o acompanhamento, os procedimentos e as responsabilidades.", "/method-planear.svg"],
  ["03", "Acompanhar", "Mantemos os serviços contratados e os prazos sob acompanhamento.", "/method-acompanhar.svg"],
  ["04", "Analisar", "Ajudamos a interpretar informação e indicadores para apoiar decisões.", "/method-analisar.svg"],
  ["05", "Melhorar", "Ajustamos o acompanhamento à medida que o seu negócio evolui.", "/method-melhorar.svg"],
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
  {
    question: "Que serviços podem integrar o acompanhamento?",
    answer:
      "Consoante a atividade e as necessidades, o acompanhamento pode incluir contabilidade, fiscalidade, apoio à gestão, processamento salarial e serviços administrativos complementares. O âmbito é apresentado na proposta.",
  },
  {
    question: "A FERGUIMA faz processamento de salários?",
    answer:
      "Sim. A FERGUIMA disponibiliza processamento salarial e apoio nas tarefas administrativas relacionadas com os trabalhadores. Os serviços incluídos são definidos de acordo com as necessidades de cada empresa.",
  },
  {
    question: "Posso pedir apenas um serviço específico?",
    answer:
      "Pode indicar a necessidade concreta no primeiro contacto. A FERGUIMA avaliará o enquadramento e apresentará os serviços e procedimentos adequados numa proposta.",
  },
  {
    question: "Como funciona o início do acompanhamento?",
    answer:
      "Começamos por conhecer a atividade e os objetivos do negócio. Antes do início, são definidos o âmbito dos serviços, os procedimentos, as responsabilidades e os meios de comunicação.",
  },
  {
    question: "Que informação devo partilhar para pedir uma proposta?",
    answer:
      "Pode começar por indicar a atividade, a dimensão do negócio e o tipo de apoio que procura. Se forem necessários documentos adicionais, os meios e procedimentos para os enviar serão combinados consigo.",
  },
  {
    question: "Já tenho contabilista. Posso falar com a FERGUIMA?",
    answer:
      "Sim. Pode conversar connosco para explicar a sua situação e perceber se o acompanhamento se adequa às suas necessidades. Se decidir avançar, os passos e o momento de transição serão acordados antes do início.",
  },
];

const heroSlides = [
  {
    image: "/logo-ferguima.jpeg",
    alt: "Logótipo FERGUIMA sobre fundo azul-marinho.",
    caption: ["CONTABILIDADE", "GESTÃO", "FISCALIDADE"],
  },
  {
    image: "/office-ferguima-01.jpeg",
    alt: "Escritório FERGUIMA com parede azul-marinho, logótipo dourado e postos de trabalho.",
    caption: ["ESCRITÓRIO"],
  },
  {
    image: "/office-ferguima-02.jpeg",
    alt: "Sala de reuniões FERGUIMA com mesa ampla, cadeiras claras e parede azul-marinho com logótipo.",
    caption: ["SALA DE REUNIÕES"],
  },
  {
    image: "/office-ferguima-03.jpeg",
    alt: "Gabinete de direção FERGUIMA com mobiliário de madeira, estantes e identidade azul-marinho e dourada.",
    caption: ["GABINETE"],
  },
  {
    image: "/office-ferguima-04.jpeg",
    alt: "Zona de receção FERGUIMA com sofás claros, balcão de madeira e painel de marca azul-marinho.",
    caption: ["RECEÇÃO"],
  },
];

const teamSlides = [
  {
    image: "/team-ferguima-01.jpeg",
    alt: "Profissional FERGUIMA numa reunião de trabalho, com o logótipo ao fundo.",
    objectPosition: "35% center",
  },
  {
    image: "/team-ferguima-02.jpeg",
    alt: "Retrato de uma profissional FERGUIMA junto ao logótipo da empresa.",
    objectPosition: "center 30%",
  },
  {
    image: "/team-ferguima-03.jpeg",
    alt: "Profissional FERGUIMA a analisar documentos no escritório.",
    objectPosition: "35% center",
  },
  {
    image: "/team-ferguima-04.jpeg",
    alt: "Profissional FERGUIMA a trabalhar à secretária.",
    objectPosition: "center 30%",
  },
  {
    image: "/team-ferguima-05.jpeg",
    alt: "Profissional FERGUIMA no seu posto de trabalho.",
    objectPosition: "center 30%",
  },
];

type Page =
  | "home"
  | "about"
  | "services"
  | "method"
  | "team"
  | "applications"
  | "faq"
  | "contact";

type SlideDirection = "next" | "previous";

const routes: Record<string, Page> = {
  "/": "home",
  "/sobre": "about",
  "/servicos": "services",
  "/metodo": "method",
  "/equipa": "team",
  "/candidaturas": "applications",
  "/carreiras": "applications",
  "/perguntas-frequentes": "faq",
  "/contactos": "contact",
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function PlayPauseIcon({ playing }: { playing: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      {playing ? (
        <path d="M7 4v12m6-12v12" stroke="currentColor" strokeWidth="2" />
      ) : (
        <path d="m7 4 9 6-9 6V4Z" fill="currentColor" />
      )}
    </svg>
  );
}

function TeamCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [transition, setTransition] = useState<{
    from: number;
    direction: SlideDirection;
  } | null>(null);
  const [autoPlay, setAutoPlay] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const goToSlide = (nextSlide: number, direction: SlideDirection) => {
    if (nextSlide === activeSlide) return;
    setTransition({ from: activeSlide, direction });
    setActiveSlide(nextSlide);
  };
  const nextSlide = () => {
    goToSlide((activeSlide + 1) % teamSlides.length, "next");
  };
  const previousSlide = () => {
    goToSlide((activeSlide - 1 + teamSlides.length) % teamSlides.length, "previous");
  };

  useEffect(() => {
    if (
      !autoPlay ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        const nextIndex = (activeSlide + 1) % teamSlides.length;
        setTransition({ from: activeSlide, direction: "next" });
        setActiveSlide(nextIndex);
      }
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [activeSlide, autoPlay]);

  return (
    <div className="team-carousel" role="region" aria-label="Retratos ilustrativos" aria-roledescription="carrossel">
      {transition && (
        <img
          className={`carousel-slide is-leaving-${transition.direction}`}
          src={teamSlides[transition.from].image}
          style={{ objectPosition: teamSlides[transition.from].objectPosition }}
          alt=""
          aria-hidden="true"
        />
      )}
      <img
        key={teamSlides[activeSlide].image}
        className={`carousel-slide${transition ? ` is-entering-${transition.direction}` : ""}`}
        src={teamSlides[activeSlide].image}
        style={{ objectPosition: teamSlides[activeSlide].objectPosition }}
        alt={teamSlides[activeSlide].alt}
        onAnimationEnd={transition ? () => setTransition(null) : undefined}
      />
      <div className="team-slide-caption">RETRATO ILUSTRATIVO</div>
      <button
        className="carousel-arrow carousel-previous"
        type="button"
        aria-label="Retrato anterior"
        onClick={previousSlide}
      >
        <ArrowIcon />
      </button>
      <button
        className="carousel-arrow carousel-next"
        type="button"
        aria-label="Retrato seguinte"
        onClick={nextSlide}
      >
        <ArrowIcon />
      </button>
      <button
        className="carousel-autoplay"
        type="button"
        aria-label={autoPlay ? "Pausar carrossel da equipa" : "Retomar carrossel da equipa"}
        aria-pressed={autoPlay}
        onClick={() => setAutoPlay((playing) => !playing)}
      >
        <PlayPauseIcon playing={autoPlay} />
      </button>
      <div className="carousel-dots" role="group" aria-label="Escolher retrato">
        {teamSlides.map((slide, index) => (
          <button
            className={index === activeSlide ? "is-active" : ""}
            type="button"
            aria-label={`Ver retrato ilustrativo ${index + 1}`}
            aria-pressed={index === activeSlide}
            key={slide.image}
            onClick={() => {
              const forwardDistance = (index - activeSlide + teamSlides.length) % teamSlides.length;
              goToSlide(index, forwardDistance <= teamSlides.length / 2 ? "next" : "previous");
            }}
          />
        ))}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideTransition, setSlideTransition] = useState<{
    from: number;
    direction: SlideDirection;
  } | null>(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const page = routes[currentPath] ?? "home";

  const goToSlide = (nextSlide: number, direction: SlideDirection) => {
    if (nextSlide === activeSlide) return;
    setSlideTransition({ from: activeSlide, direction });
    setActiveSlide(nextSlide);
  };
  const selectSlide = (nextSlide: number) => {
    const forwardDistance = (nextSlide - activeSlide + heroSlides.length) % heroSlides.length;
    goToSlide(
      nextSlide,
      forwardDistance <= heroSlides.length / 2 ? "next" : "previous",
    );
  };
  const previousSlide = () => {
    goToSlide((activeSlide - 1 + heroSlides.length) % heroSlides.length, "previous");
  };
  const nextSlide = () => {
    goToSlide((activeSlide + 1) % heroSlides.length, "next");
  };

  useEffect(() => {
    if (
      page !== "home" ||
      !autoPlay ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        const nextIndex = (activeSlide + 1) % heroSlides.length;
        setSlideTransition({ from: activeSlide, direction: "next" });
        setActiveSlide(nextIndex);
      }
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [activeSlide, autoPlay, page]);
  const closeMenu = () => setMenuOpen(false);
  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const attachment = formData.get("anexo");
    if (attachment instanceof File && attachment.size > 0) {
      const hasPdfExtension = attachment.name.toLowerCase().endsWith(".pdf");
      const hasPdfMimeType = attachment.type === "application/pdf" || attachment.type === "";
      if (!hasPdfExtension || !hasPdfMimeType) {
        window.alert("Selecione um ficheiro PDF.");
        return;
      }
    }
    const fields = [
      ["Nome", formData.get("nome")],
      ["Email", formData.get("email")],
      ["Telefone", formData.get("telefone")],
      ["Empresa/atividade", formData.get("atividade")],
      ["Assunto", formData.get("assunto")],
      ["Mensagem", formData.get("mensagem")],
    ];
    if (attachment instanceof File && attachment.size > 0) {
      fields.push(["Ficheiro selecionado (anexar manualmente)", attachment.name]);
    }
    const body = fields
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n\n");
    window.location.href = `mailto:geral@ferguima.com?subject=${encodeURIComponent(String(formData.get("assunto") || "Contacto FERGUIMA"))}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <header className="site-header">
        <a className="brand" href="/" aria-label="FERGUIMA — página inicial" onClick={closeMenu}>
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
          <a href="/sobre" onClick={closeMenu}>Sobre</a>
          <a href="/servicos" onClick={closeMenu}>Serviços</a>
          <a href="/metodo" onClick={closeMenu}>Método</a>
          <a href="/equipa" onClick={closeMenu}>Equipa</a>
          <a href="/candidaturas" onClick={closeMenu}>Candidaturas</a>
          <a href="/perguntas-frequentes" onClick={closeMenu}>FAQs</a>
          <a className="nav-contact" href="/contactos" onClick={closeMenu}>
            Vamos conversar <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        {page === "home" && <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span /> FERGUIMA · CONTABILIDADE &amp; GESTÃO</p>
            <h1>Mais clareza para cuidar do <em>seu negócio.</em></h1>
            <p className="hero-lede">
              A contabilidade é mais do que cumprir obrigações. É compreender o negócio,
              acompanhar decisões e preparar o futuro.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="/contactos">Fale connosco <ArrowIcon /></a>
              <a className="text-link" href="/servicos">Conheça os serviços</a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <p>Rigor no trabalho. Proximidade na relação.</p>
            </div>
          </div>
          <div className="hero-art" role="region" aria-label="Espaços FERGUIMA" aria-roledescription="carrossel">
            {slideTransition && (
              <img
                className={`carousel-slide is-leaving-${slideTransition.direction}${slideTransition.from === 0 ? " is-brand-slide" : ""}`}
                src={heroSlides[slideTransition.from].image}
                alt=""
                aria-hidden="true"
              />
            )}
            <img
              key={heroSlides[activeSlide].image}
              className={`carousel-slide${activeSlide === 0 ? " is-brand-slide" : ""}${slideTransition ? ` is-entering-${slideTransition.direction}` : ""}`}
              src={heroSlides[activeSlide].image}
              alt={heroSlides[activeSlide].alt}
              onAnimationEnd={slideTransition ? () => setSlideTransition(null) : undefined}
            />
            <div className="art-caption">
              {heroSlides[activeSlide].caption.map((label) => <span key={label}>{label}</span>)}
            </div>
            <div className="art-seal" aria-hidden="true">F<span>·</span>G</div>
            <button className="carousel-arrow carousel-previous" type="button" aria-label="Imagem anterior" onClick={previousSlide}>
              <ArrowIcon />
            </button>
            <button className="carousel-arrow carousel-next" type="button" aria-label="Imagem seguinte" onClick={nextSlide}>
              <ArrowIcon />
            </button>
            <button
              className="carousel-autoplay"
              type="button"
              aria-label={autoPlay ? "Pausar carrossel" : "Retomar carrossel"}
              aria-pressed={autoPlay}
              onClick={() => setAutoPlay((playing) => !playing)}
            >
              <PlayPauseIcon playing={autoPlay} />
            </button>
            <div className="carousel-dots" role="group" aria-label="Escolher imagem">
              {heroSlides.map((slide, index) => (
                <button
                  className={index === activeSlide ? "is-active" : ""}
                  type="button"
                  aria-label={`Ver imagem ${index + 1}: ${slide.caption.join(", ")}`}
                  aria-pressed={index === activeSlide}
                  key={slide.image}
                  onClick={() => selectSlide(index)}
                />
              ))}
            </div>
          </div>
          <div className="hero-bottom">
            <span>ACOMPANHAMENTO PRÓXIMO</span>
            <span>INFORMAÇÃO FIÁVEL</span>
            <span>DECISÕES CONSCIENTES</span>
            <a href="/sobre" aria-label="Conheça a FERGUIMA">↓</a>
          </div>
        </section>}

        {page === "about" && <section className="intro section-wrap">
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
              <a className="text-link text-link-gold" href="/equipa">Conheça a FERGUIMA <ArrowIcon /></a>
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
        </section>}

        {page === "services" && <>
        <section className="services-section">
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
                  <a href="/contactos" aria-label={`Fale connosco sobre ${service.title}`}>
                    <ArrowIcon />
                  </a>
                </article>
              ))}
            </div>
            <p className="services-footnote">
              Os serviços complementares e respetivas condições são apresentados previamente em proposta.
            </p>
          </div>
        </section></>}

        {page === "method" && <section className="method-section section-wrap">
          <div className="section-kicker"><span>03</span> COMO TRABALHAMOS</div>
          <div className="method-heading">
            <h2>Ouvir primeiro.<br /><em>Acompanhar sempre.</em></h2>
            <p>
              Um bom acompanhamento começa por ouvir e compreender. Trabalhamos de forma
              estruturada, transparente e ajustada à realidade de cada cliente.
            </p>
          </div>
          <div className="steps-list">
            {steps.map(([number, title, description, image]) => (
              <article className="step" key={number}>
                <span className="step-number">{number}</span>
                <img className="step-image" src={image} alt="" loading="lazy" decoding="async" />
                <div className="step-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span className="step-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>}

        {page === "services" && <section className="audience-section">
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
        </section>}

        {page === "team" && <section className="founder-section section-wrap">
          <div className="team-visual">
            <TeamCarousel />
            <p className="team-disclaimer">
              Imagens geradas por IA para fins ilustrativos.
            </p>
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
        </section>}

        {page === "applications" && <section className="careers-section section-wrap">
          <div className="section-kicker"><span>06</span> CARREIRAS E OPORTUNIDADES</div>
          <div className="careers-heading">
            <h2>O próximo passo<br />pode ser <em>na FERGUIMA.</em></h2>
            <p>
              Consulte a oportunidade em aberto ou envie uma candidatura espontânea
              para futuras vagas.
            </p>
          </div>
          <div className="careers-grid">
            <article className="job-opening">
              <div className="job-heading">
                <div>
                  <p className="job-kicker">OFERTA DE TRABALHO</p>
                  <h3>Assistente Administrativo/a</h3>
                </div>
                <span className="job-status">RECRUTAMENTO ABERTO</span>
              </div>
              <p className="job-intro">
                Procuramos uma pessoa organizada e responsável para apoiar o funcionamento
                diário do escritório e a equipa FERGUIMA.
              </p>
              <div className="job-details">
                <div>
                  <h4>Principais funções</h4>
                  <ul>
                    <li>Organizar documentação, arquivo e correspondência.</li>
                    <li>Apoiar tarefas administrativas e o atendimento a clientes.</li>
                    <li>Dar suporte à equipa na gestão diária de processos.</li>
                  </ul>
                </div>
                <div>
                  <h4>Perfil valorizado</h4>
                  <ul>
                    <li>Organização, responsabilidade e atenção ao detalhe.</li>
                    <li>Boa comunicação e facilidade no uso de ferramentas digitais.</li>
                    <li>Discrição no tratamento de informação e gosto pelo trabalho em equipa.</li>
                  </ul>
                </div>
              </div>
              <div className="job-footer">
                <p>Envie o seu CV ou perfil profissional através do formulário de contacto.</p>
                <a className="button button-dark job-apply" href="/contactos?assunto=Candidatura%20a%20Administrativo%2Fa">
                  Candidatar-me <ArrowIcon />
                </a>
              </div>
            </article>
            <aside className="spontaneous-card">
              <span className="spontaneous-label">OUTRAS OPORTUNIDADES</span>
              <div>
                <span className="careers-star" aria-hidden="true">✳</span>
                <h3>Candidatura espontânea</h3>
                <p>
                  Não encontrou a oportunidade certa? Partilhe o seu percurso e a área
                  em que gostaria de trabalhar connosco.
                </p>
              </div>
              <a className="button button-outline" href="/contactos?assunto=Candidatura%20espont%C3%A2nea">
                Enviar candidatura <ArrowIcon />
              </a>
            </aside>
          </div>
        </section>}

        {page === "faq" && <section className="faq-section">
          <div className="section-wrap faq-layout">
            <div>
              <div className="section-kicker section-kicker-light"><span>07</span> PERGUNTAS FREQUENTES</div>
              <h2>O que precisa<br />de <em>saber.</em></h2>
              <p>Não encontra a resposta? Fale connosco e teremos todo o gosto em ajudar.</p>
              <a className="button button-outline" href="/contactos">Entre em contacto <ArrowIcon /></a>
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
        </section>}

        {page === "contact" && <section className="contact-section section-wrap">
          <div className="section-kicker"><span>08</span> CONTACTOS</div>
          <div className="contact-layout">
            <div>
              <h2>Vamos falar<br />do <em>seu negócio.</em></h2>
              <p>
                Estamos disponíveis para conhecer a sua atividade, ouvir as suas necessidades
                e perceber como a FERGUIMA poderá contribuir.
              </p>
              <div className="contact-details">
                <a className="contact-detail" href="mailto:geral@ferguima.com">
                  <span className="contact-detail-label">Email</span>
                  <strong>geral@ferguima.com</strong>
                  <span className="contact-detail-arrow"><ArrowIcon /></span>
                </a>
                <a className="contact-detail" href="https://wa.me/351912345678" target="_blank" rel="noreferrer">
                  <span className="contact-detail-label">WhatsApp</span>
                  <strong>+351 912 345 678</strong>
                  <span className="contact-detail-arrow"><ArrowIcon /></span>
                </a>
                <div className="contact-detail contact-detail-location">
                  <span className="contact-detail-label">Escritório</span>
                  <strong>Fábrica ASA</strong>
                  <p>Estrada Nacional, R. de Covas 105<br />4835-164 Guimarães</p>
                  <a
                    className="contact-map-link"
                    href="https://www.google.com/maps?q=41.4196882,-8.3027615"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver localização no Google Maps <ArrowIcon />
                  </a>
                </div>
                <div className="contact-detail contact-detail-hours">
                  <div>
                    <span className="contact-detail-label">Horário de funcionamento</span>
                    <strong>Segunda a sexta-feira</strong>
                  </div>
                  <p>09:00–18:00</p>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label>
                Nome
                <input autoComplete="name" name="nome" required />
              </label>
              <div className="form-row">
                <label>
                  <span className="contact-label-heading">Email</span>
                  <input autoComplete="email" name="email" type="email" required />
                </label>
                <label>
                  <span className="contact-label-heading">
                    Telefone <span>(opcional)</span>
                  </span>
                  <input autoComplete="tel" name="telefone" type="tel" />
                </label>
              </div>
              <label>
                Empresa ou atividade
                <input autoComplete="organization" name="atividade" />
              </label>
              <label>
                Assunto
                <input
                  name="assunto"
                  required
                  defaultValue={new URLSearchParams(window.location.search).get("assunto") ?? ""}
                />
              </label>
              <label>
                Mensagem
                <textarea name="mensagem" rows={4} required />
              </label>
              <label className="contact-file-field">
                Anexo <span>(opcional, apenas PDF)</span>
                <input name="anexo" type="file" accept=".pdf,application/pdf" />
              </label>
              <small className="contact-upload-note">
                O site ainda não envia nem guarda anexos. Se selecionar um PDF, anexe-o manualmente
                à mensagem de email que será preparada.
              </small>
              <button className="button button-dark" type="submit">Preparar mensagem <ArrowIcon /></button>
              <small>
                O formulário prepara uma mensagem para geral@ferguima.com na aplicação de email
                do seu dispositivo. O site não guarda os seus dados.
              </small>
            </form>
          </div>
          <div className="contact-map">
            <iframe
              title="Localização da FERGUIMA na Fábrica ASA, Guimarães"
              src="https://maps.google.com/maps?output=embed&q=41.4196882,-8.3027615&z=17"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>}
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="/">FERGUIMA<span>CONTABILIDADE &amp; GESTÃO</span></a>
        <p>Rigor no trabalho. Proximidade na relação.</p>
        <a href="/" className="back-top">VOLTAR AO INÍCIO ↑</a>
        <nav className="footer-nav" aria-label="Páginas do site">
          <a href="/sobre">Sobre</a>
          <a href="/servicos">Serviços</a>
          <a href="/metodo">Método</a>
          <a href="/equipa">Equipa</a>
          <a href="/candidaturas">Candidaturas espontâneas</a>
          <a href="/perguntas-frequentes">Perguntas frequentes</a>
          <a href="/contactos">Contactos</a>
        </nav>
        <small>© {new Date().getFullYear()} FERGUIMA. Todos os direitos reservados.</small>
      </footer>
    </>
  );
}

export default App;
