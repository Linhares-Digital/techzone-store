import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Cable, Cpu, Gamepad2,
  Headphones, Laptop, Menu, MessageCircle, Search, ShieldCheck, ShoppingBag,
  Smartphone, Sparkles, Truck, X, Zap,
} from "lucide-react";

const categories = [
  { name: "Smartphones", icon: Smartphone, number: "01" },
  { name: "Acessórios", icon: Cable, number: "02" },
  { name: "Fones de ouvido", icon: AudioLines, number: "03" },
  { name: "Carregadores", icon: Zap, number: "04" },
  { name: "Computadores", icon: Laptop, number: "05" },
  { name: "Periféricos", icon: Gamepad2, number: "06" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TechZone Store — A tecnologia que move o seu mundo" },
      { name: "description", content: "Inovação, conectividade e tecnologia em um só lugar. Conheça a TechZone Store." },
      { property: "og:title", content: "TechZone Store" },
      { property: "og:description", content: "A tecnologia que move o seu mundo." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount] = useState(0);
  const filteredCategories = useMemo(
    () => categories.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())),
    [search],
  );
  const scrollToCatalog = () => document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="tz-site">
      <div className="tz-topline"><span className="tz-live-dot" /> TECHZONE STORE <i /> TECNOLOGIA SEM LIMITES <i /> INOVAÇÃO EM CADA DETALHE</div>
      <header className="tz-header">
        <a className="tz-logo" href="#" aria-label="TechZone Store início"><span className="tz-logo-icon"><Cpu size={22} /></span><span>TECH<span>ZONE</span><small>STORE / DIGITAL EXPERIENCE</small></span></a>
        <nav className={menuOpen ? "tz-nav is-open" : "tz-nav"}>
          <a href="#catalogo" onClick={() => setMenuOpen(false)}>Produtos</a>
          <a href="#categorias" onClick={() => setMenuOpen(false)}>Categorias</a>
          <a href="#experiencia" onClick={() => setMenuOpen(false)}>Nossa experiência</a>
        </nav>
        <div className="tz-header-actions">
          <button className="tz-search-trigger" onClick={scrollToCatalog} aria-label="Buscar produtos"><Search size={19} /></button>
          <button className="tz-cart-trigger" onClick={() => setCartOpen(true)}><ShoppingBag size={17} /><span>Sacola</span><b>{cartCount}</b></button>
          <button className="tz-mobile-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="tz-hero">
        <div className="tz-hero-grid" />
        <div className="tz-hero-glow tz-glow-blue" /><div className="tz-hero-glow tz-glow-purple" />
        <div className="tz-hero-copy">
          <div className="tz-eyebrow"><span /> FUTURE IS NOW <i /></div>
          <h1>A TECNOLOGIA<br />QUE MOVE <em>O SEU</em><br /><span>MUNDO.</span></h1>
          <p>Inovação, conectividade e tecnologia em um só lugar. Descubra uma nova forma de viver conectado.</p>
          <div className="tz-hero-buttons">
            <button className="tz-primary-btn" onClick={scrollToCatalog}>EXPLORAR PRODUTOS <ArrowUpRight size={18} /></button>
            <a className="tz-secondary-btn" href="#novidades">VER NOVIDADES <ArrowRight size={16} /></a>
          </div>
          <div className="tz-hero-foot"><span><b>01</b> / TECH FOR LIFE</span><i /><span>DESIGN. PERFORMANCE. INOVAÇÃO.</span></div>
        </div>
        <div className="tz-device-stage" aria-label="Composição futurista de dispositivos">
          <div className="tz-orbit tz-orbit-one" /><div className="tz-orbit tz-orbit-two" /><div className="tz-orbit tz-orbit-three" />
          <div className="tz-device tz-phone"><div className="tz-phone-screen"><div className="tz-phone-camera" /><div className="tz-phone-clock">09:41</div><div className="tz-screen-light" /><div className="tz-app-grid"><i /><i /><i /><i /></div></div></div>
          <div className="tz-device tz-tablet"><div className="tz-tablet-screen"><div className="tz-tablet-wave" /><div className="tz-tablet-wave second" /></div></div>
          <div className="tz-earbud-case"><div className="tz-earbud e-one" /><div className="tz-earbud e-two" /></div>
          <div className="tz-floating-label tz-label-one"><Zap size={14} /> PERFORMANCE</div>
          <div className="tz-floating-label tz-label-two"><span /> NEXT GENERATION</div>
          <div className="tz-stage-code">TZ <i>/</i> 2026</div>
        </div>
        <a className="tz-scroll-cue" href="#categorias">SCROLL TO EXPLORE <ArrowDown size={13} /></a>
        <span className="tz-hero-number">INNOVATION / 001</span>
      </section>

      <section className="tz-benefits" id="experiencia">
        <div><Truck /><span><b>Entrega para todo o Brasil</b><small>Consulte condições disponíveis</small></span></div>
        <div><ShieldCheck /><span><b>Compra com segurança</b><small>Pagamento seguro após configuração</small></span></div>
        <div><Headphones /><span><b>Suporte especializado</b><small>Atendimento para ajudar você</small></span></div>
        <div><Sparkles /><span><b>Curadoria TechZone</b><small>Tecnologia em destaque</small></span></div>
      </section>

      <section className="tz-section tz-categories" id="categorias">
        <div className="tz-section-heading"><div><div className="tz-eyebrow">EXPLORE POR UNIVERSO</div><h2>Encontre sua próxima <span>conexão.</span></h2></div><span className="tz-section-index">06 CATEGORIAS / TZ</span></div>
        <div className="tz-category-grid">{categories.map(({ name, icon: Icon, number }) => <button key={name} className={activeCategory === name ? "tz-category-card active" : "tz-category-card"} onClick={() => { setActiveCategory(name); scrollToCatalog(); }}><small>{number}</small><Icon size={27} /><b>{name}</b><ArrowUpRight className="tz-category-arrow" size={17} /></button>)}</div>
      </section>

      <section className="tz-section tz-catalog" id="catalogo">
        <div className="tz-section-heading tz-catalog-heading"><div><div className="tz-eyebrow">CURADORIA TECHZONE</div><h2>Seu próximo <span>upgrade.</span></h2><p>Produtos selecionados para acompanhar seu ritmo.</p></div>
          <label className="tz-search-field"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar categoria..." /></label>
        </div>
        <div className="tz-filter-row"><button className={activeCategory === "Todos" ? "active" : ""} onClick={() => setActiveCategory("Todos")}>Todas as categorias</button>{categories.map((item) => <button key={item.name} className={activeCategory === item.name ? "active" : ""} onClick={() => setActiveCategory(item.name)}>{item.name}</button>)}</div>
        <div className="tz-catalog-empty">
          <div className="tz-empty-icon"><Cpu size={30} /></div>
          <div className="tz-eyebrow">VITRINE EM PREPARAÇÃO</div>
          <h3>Seu próximo upgrade está chegando.</h3>
          <p>Os produtos aparecerão aqui assim que forem cadastrados no painel da loja. Nenhum preço, marca ou especificação será inventado.</p>
          <div className="tz-empty-categories">{filteredCategories.length ? filteredCategories.map((item) => <button key={item.name} onClick={() => setActiveCategory(item.name)}>{item.name}<ArrowUpRight size={14} /></button>) : <span>Nenhuma categoria corresponde à busca.</span>}</div>
        </div>
      </section>

      <section className="tz-feature-banner" id="novidades">
        <div className="tz-feature-halo" /><div className="tz-feature-copy"><div className="tz-eyebrow">A PRÓXIMA GERAÇÃO COMEÇA AQUI</div><h2>Conecte-se ao<br /><span>que vem depois.</span></h2><p>Explore a curadoria TechZone e encontre tecnologia para ir além.</p><button className="tz-primary-btn" onClick={scrollToCatalog}>DESCOBRIR PRODUTOS <ArrowUpRight size={18} /></button></div>
        <div className="tz-feature-art"><div className="tz-feature-orbit" /><div className="tz-feature-core"><Cpu size={72} /></div><span>TZ / FUTURE SYSTEMS</span></div>
      </section>

      <footer className="tz-footer"><a className="tz-logo" href="#"><span className="tz-logo-icon"><Cpu size={22} /></span><span>TECH<span>ZONE</span><small>STORE / DIGITAL EXPERIENCE</small></span></a><p>Tecnologia que move o seu mundo.</p><small>© 2026 TECHZONE STORE. TODOS OS DIREITOS RESERVADOS.</small></footer>
      <a className="tz-whatsapp" href="https://wa.me/5562994897943?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20os%20produtos%20da%20TechZone%20Store." target="_blank" rel="noreferrer" aria-label="WhatsApp"><ShoppingBag size={23} /></a>
      {cartOpen && <div className="tz-drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="tz-cart-drawer" onClick={(event) => event.stopPropagation()}><div className="tz-drawer-head"><div><div className="tz-eyebrow">SUA COMPRA</div><h2>Sacola <span>({cartCount})</span></h2></div><button onClick={() => setCartOpen(false)} aria-label="Fechar sacola"><X /></button></div><div className="tz-cart-empty"><ShoppingBag size={35} /><h3>Sua sacola está vazia</h3><p>Os itens adicionados aparecerão aqui. A finalização de pedidos será ativada junto ao backend e ao gateway de pagamento.</p><button className="tz-primary-btn" onClick={() => { setCartOpen(false); scrollToCatalog(); }}>EXPLORAR PRODUTOS</button></div></aside></div>}
    </main>
  );
}
