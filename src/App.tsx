import { useState } from 'react'
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clapperboard,
  Film,
  Headphones,
  CirclePlay,
  Goal,
  Menu,
  MonitorPlay,
  Play,
  Smartphone,
  Tv,
  Wifi,
  X,
  Zap,
} from 'lucide-react'
import './styles.css'

const benefits = [
  { icon: Wifi, title: 'Funciona pela internet', text: 'Sem antena, fios ou instalação complicada.' },
  { icon: Smartphone, title: 'Acesso por aplicativo', text: 'Abra e assista no app que você já conhece.' },
  { icon: Clapperboard, title: 'Canais + Filmes + Séries', text: 'Tudo em um só lugar, para toda a família.' },
  { icon: Zap, title: 'Lista sempre atualizada', text: 'Novos conteúdos e canais todos os dias.' },
  { icon: MonitorPlay, title: 'Multi-dispositivo', text: 'Na TV, no celular, no computador ou TV Box.' },
  { icon: Check, title: 'Sem contrato de fidelidade', text: 'Você escolhe quando continuar. Sem letras miúdas.' },
]

const plans = [
  { name: '1 Tela', price: '35', note: 'para começar', featured: false },
  { name: '2 Telas', price: '55', note: 'mais vendido', featured: true },
  { name: '3 Telas', price: '75', note: 'para compartilhar', featured: false },
]

const features = [
  { icon: Wifi, title: 'Servidor estável', text: '99.9% de disponibilidade para você não perder nada.' },
  { icon: Headphones, title: 'Suporte rápido', text: 'Atendimento de verdade pelo WhatsApp, todos os dias.' },
  { icon: Zap, title: 'Preços justos e fixos', text: 'Você sabe quanto paga. Sem surpresas na renovação.' },
  { icon: Film, title: 'Lista atualizada diariamente', text: 'Conteúdo novo e organizado para encontrar fácil.' },
  { icon: Tv, title: 'Em qualquer dispositivo', text: 'Use na sua Smart TV, celular, TV Box ou computador.' },
  { icon: X, title: 'Cancele quando quiser', text: 'Sem multa, sem contrato e sem burocracia.' },
]

const faqItems = [
  ['Preciso de antena?', 'Não. O Streamline funciona pela internet, então você não precisa de antena, cabo ou instalação.'],
  ['Funciona em Smart TV?', 'Sim. Você pode assistir em Smart TVs compatíveis, TV Box, celulares, tablets e computadores.'],
  ['Posso testar antes?', 'Sim. Fale com a nossa equipe pelo WhatsApp e solicite seu teste grátis.'],
  ['Como funciona o pagamento?', 'O pagamento é mensal e seguro. Após a confirmação, seu acesso é ativado em poucos minutos.'],
  ['Posso cancelar quando quiser?', 'Pode sim. Não existe fidelidade, multa ou renovação automática obrigatória.'],
  ['Quantas telas posso usar ao mesmo tempo?', 'Você escolhe entre 1, 2 ou 3 telas simultâneas conforme o plano contratado.'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <div className="noise" />
      <header className="navbar">
        <button className="brand" onClick={() => scrollTo('inicio')} aria-label="Voltar ao início">
          <span className="brand-mark"><Play size={15} fill="currentColor" /></span>
          <span>stream<span>line</span></span>
        </button>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
          <button onClick={() => scrollTo('inicio')}>Início</button>
          <button onClick={() => scrollTo('planos')}>Planos</button>
          <button onClick={() => scrollTo('como-funciona')}>Como funciona</button>
          <button onClick={() => scrollTo('faq')}>FAQ</button>
          <button className="nav-cta" onClick={() => scrollTo('planos')}>Começar agora <ArrowRight size={16} /></button>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="inicio">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> TV online do seu jeito</div>
            <h1>Assista TV online <em>com qualidade.</em></h1>
            <p className="hero-subtitle">Canais, filmes e séries em Full HD e 4K. Funciona em Smart TV, celular, TV Box e computador.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => scrollTo('planos')}>Quero testar grátis <ArrowRight size={18} /></button>
              <button className="button button-ghost" onClick={() => scrollTo('planos')}>Ver planos <Play size={15} fill="currentColor" /></button>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack"><span>AM</span><span>JR</span><span>LC</span><span>+</span></div>
              <div><strong>+10.000 pessoas assistindo</strong><small>Junte-se a quem já escolheu o Streamline</small></div>
            </div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="screen-card">
              <div className="screen-top"><span className="screen-live"><i /> AO VIVO</span><span>21:45</span></div>
              <div className="screen-image"><img src="./hero-room.png" alt="Casal assistindo TV em uma sala aconchegante" /><div className="screen-glow" /><div className="screen-play"><Play size={25} fill="currentColor" /></div><span className="screen-caption">A melhor experiência começa aqui.</span></div>
              <div className="screen-bottom"><span><span className="equalizer"><i /><i /><i /><i /></span> Streamline original</span><span>4K UHD</span></div>
            </div>
            <div className="floating-chip chip-channels"><Tv size={17} /><span><strong>+10.000</strong><small>canais ao vivo</small></span></div>
            <div className="floating-chip chip-quality"><span className="quality-icon">4K</span><span><strong>Ultra HD</strong><small>qualidade máxima</small></span></div>
          </div>
        </section>

        <section className="stats-bar"><div><strong>99.9%</strong><span>Uptime garantido</span></div><i /><div><strong>24/7</strong><span>Suporte de verdade</span></div><i /><div><strong>+10.000</strong><span>Canais disponíveis</span></div></section>

        <section className="trial-banner section-wrap" id="teste-gratis">
          <div className="trial-copy"><span className="section-kicker">Acesso especial</span><h2><span>4 horas</span><br />grátis para você.</h2><p>Teste agora sem compromisso. Filmes, séries, TV ao vivo e futebol — tudo na palma da sua mão.</p><div className="trial-types"><span><Film size={17} /> Filmes</span><span><CirclePlay size={17} /> Séries</span><span><Tv size={17} /> TV ao vivo</span><span><Goal size={17} /> Futebol</span></div><button className="button button-primary" onClick={() => window.open('https://wa.me/5500000000000', '_blank')}>Quero meu teste de 4 horas <ArrowRight size={18} /></button></div>
        </section>

        <section className="intro section-wrap" id="o-que-e">
          <div className="section-heading split-heading"><div><span className="section-kicker">01 — simplicidade primeiro</span><h2>Televisão.<br /><span>Do seu jeito.</span></h2></div><p>IPTV é TV pela internet. Sem antena, sem cabo, sem complicação. Você escolhe o que assistir e leva sua programação para onde quiser.</p></div>
          <div className="benefit-grid">{benefits.map(({ icon: Icon, title, text }, index) => <article className="benefit-card" key={title}><span className="card-number">0{index + 1}</span><Icon size={23} strokeWidth={1.7} /><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="plans-section section-wrap" id="planos">
          <div className="section-heading centered"><span className="section-kicker">02 — escolha o seu</span><h2>Um plano simples.<br /><span>Uma experiência completa.</span></h2><p>Comece a assistir em minutos. Todos os planos incluem tudo o que você precisa.</p></div>
          <div className="plans-grid">{plans.map((plan) => <article className={plan.featured ? 'plan-card featured' : 'plan-card'} key={plan.name}>{plan.featured && <div className="popular-tag">Mais vendido</div>}<div className="plan-head"><span className="plan-icon"><MonitorPlay size={22} /></span><span className="plan-note">{plan.note}</span></div><h3>{plan.name}</h3><div className="price"><small>R$</small><strong>{plan.price}</strong><span>/mês</span></div><div className="plan-divider" /><ul><li><Check size={16} /> {plan.name.replace(' Tela', ' tela').replace(' Telas', ' telas')} simultânea{plan.name === '1 Tela' ? '' : 's'}</li><li><Check size={16} /> Full HD e 4K</li><li><Check size={16} /> Canais + filmes + séries</li><li><Check size={16} /> Suporte via WhatsApp</li><li><Check size={16} /> Ativação imediata</li><li><Check size={16} /> Sem fidelidade</li></ul><button className={plan.featured ? 'button button-primary full-width' : 'button button-outline full-width'} onClick={() => window.open('https://wa.me/5500000000000', '_blank')}>Assinar agora <ArrowRight size={17} /></button></article>)}</div>
          <p className="secure-note"><Check size={14} /> Pagamento seguro <i /> Ativação em minutos <i /> Cancele quando quiser</p>
        </section>

        <section className="how-section section-wrap" id="como-funciona"><div className="how-visual"><div className="how-circle"><span>30</span><small>dias de acesso</small></div><span className="how-label label-top">sem contrato</span><span className="how-label label-bottom">renove só se quiser</span></div><div className="how-copy"><span className="section-kicker">03 — sem complicação</span><h2>Comece em<br /><span>poucos minutos.</span></h2><div className="steps"><div><b>01</b><p><strong>Escolha seu plano</strong><span>Selecione o número de telas ideal para você.</span></p></div><div><b>02</b><p><strong>Faça o pagamento</strong><span>Pagamento mensal, rápido e seguro.</span></p></div><div><b>03</b><p><strong>Receba seu acesso</strong><span>Ativação imediata e suporte para começar.</span></p></div></div></div></section>

        <section className="features-section section-wrap"><div className="section-heading centered"><span className="section-kicker">04 — feito para você</span><h2>Por que escolher<br /><span>o Streamline?</span></h2></div><div className="features-grid">{features.map(({ icon: Icon, title, text }) => <article className="feature-card" key={title}><Icon size={21} /><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>

        <section className="faq-section section-wrap" id="faq"><div className="section-heading"><span className="section-kicker">05 — ainda ficou alguma dúvida?</span><h2>Perguntas<br /><span>frequentes.</span></h2></div><div className="faq-list">{faqItems.map(([question, answer], index) => <button className={openFaq === index ? 'faq-item open' : 'faq-item'} key={question} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span className="faq-question"><b>0{index + 1}</b>{question}</span><ChevronDown size={20} />{openFaq === index && <p>{answer}</p>}</button>)}</div></section>

        <section className="final-cta section-wrap"><div><span className="section-kicker">Pronto para assistir?</span><h2>Seu entretenimento.<br /><em>Do seu jeito.</em></h2></div><button className="button button-primary" onClick={() => scrollTo('planos')}>Quero testar grátis <ArrowRight size={18} /></button></section>
      </main>

      <footer className="footer section-wrap"><button className="brand" onClick={() => scrollTo('inicio')}><span className="brand-mark"><Play size={15} fill="currentColor" /></span><span>stream<span>line</span></span></button><p>TV online sem complicação.</p><div className="footer-links"><button onClick={() => scrollTo('planos')}>Planos</button><button onClick={() => scrollTo('faq')}>Dúvidas</button><button onClick={() => window.open('https://wa.me/5500000000000', '_blank')}>WhatsApp</button></div><small>© 2024 Streamline. Feito para quem gosta de assistir.</small></footer>
      <a className="whatsapp-float" href="https://wa.me/5500000000000" target="_blank" rel="noreferrer"><span className="whatsapp-icon">◔</span><span><strong>Teste grátis disponível</strong><small>Fale com a gente</small></span></a>
    </div>
  )
}

export default App
