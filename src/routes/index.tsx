import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Cable, Cpu, Gamepad2,
  Headphones, Laptop, Menu, MessageCircle, Search, ShieldCheck, ShoppingBag,
  Smartphone, Sparkles, Truck, X, Zap, Minus, Plus,
} from "lucide-react";

const categories = [
  { name: "Smartphones", icon: Smartphone, number: "01" },
  { name: "Acessórios", icon: Cable, number: "02" },
  { name: "Fones de ouvido", icon: AudioLines, number: "03" },
  { name: "Carregadores", icon: Zap, number: "04" },
  { name: "Computadores", icon: Laptop, number: "05" },
  { name: "Periféricos", icon: Gamepad2, number: "06" },
];

const products = [
  { id: "tz-phone", name: "Smartphone Nova X", category: "Smartphones", description: "Tela ampla, câmera de alta resolução e desempenho para o dia a dia.", price: 1899.90, image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85" },
  { id: "tz-phone-pro", name: "Smartphone Nova Pro", category: "Smartphones", description: "Experiência premium, design elegante e excelente performance.", price: 2799.90, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85" },
  { id: "tz-earbuds", name: "Fone Bluetooth Air", category: "Fones de ouvido", description: "Som imersivo, estojo compacto e liberdade sem fios.", price: 189.90, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85" },
  { id: "tz-headset", name: "Headset Pulse", category: "Fones de ouvido", description: "Conforto prolongado e áudio envolvente para jogos e música.", price: 249.90, image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=85" },
  { id: "tz-charger", name: "Carregador Turbo 30W", category: "Carregadores", description: "Carregamento rápido em formato compacto.", price: 89.90, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=85" },
  { id: "tz-cable", name: "Cabo USB-C Reforçado", category: "Acessórios", description: "Cabo resistente para carregar e sincronizar seus dispositivos.", price: 39.90, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85" },
  { id: "tz-laptop", name: "Notebook Creator", category: "Computadores", description: "Produtividade e criatividade em um equipamento versátil.", price: 4299.90, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85" },
  { id: "tz-keyboard", name: "Teclado Mecânico RGB", category: "Periféricos", description: "Resposta precisa, iluminação personalizável e visual gamer.", price: 329.90, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85" },
];
const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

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
  const [cart, setCart] = useState<{ id: string; quantity: number }[]>([]);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", fulfillment: "Entrega" });
  const [orderError, setOrderError] = useState("");
  const filteredProducts = useMemo(
    () => products.filter((item) =>
      (activeCategory === "Todos" || item.category === activeCategory) &&
      (item.name + " " + item.category).toLowerCase().includes(search.toLowerCase())
    ),
    [activeCategory, search],
  );
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + (products.find((p) => p.id === item.id)?.price ?? 0) * item.quantity, 0);
  const addToCart = (id: string) => setCart((current) => {
    const existing = current.find((item) => item.id === id);
    return existing ? current.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { id, quantity: 1 }];
  });
  const updateQuantity = (id: string, delta: number) => setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0));
  const sendOrder = () => {
    if (!cart.length) { setOrderError("Adicione pelo menos um produto."); return; }
    if (!customer.name.trim() || !customer.phone.trim() || (customer.fulfillment === "Entrega" && !customer.address.trim())) {
      setOrderError("Preencha nome, WhatsApp e endereço para entrega."); return;
    }
    const lines = cart.map((item) => {
      const product = products.find((p) => p.id === item.id)!;
      return `• ${item.quantity}x ${product.name} — ${money(product.price * item.quantity)}`;
    });
    const message = [
      "Olá, TechZone Store! Quero solicitar este pedido (catálogo demonstrativo):",
      ...lines, "", `Nome: ${customer.name}`, `WhatsApp: ${customer.phone}`,
      `Recebimento: ${customer.fulfillment}`,
      customer.fulfillment === "Entrega" ? `Endereço: ${customer.address}` : "Retirada: combinar com a loja",
      `Total ilustrativo: ${money(cartTotal)}`,
      "Confirme disponibilidade, preço final, entrega e formas de pagamento, por favor."
    ].join("\\n");
    window.open("https://wa.me/5562994897943?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    setOrderError("");
  };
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
        {filteredProducts.length ? <div className="tz-products-grid">{filteredProducts.map((product) => <article className="tz-product-card" key={product.id}>
          <div className="tz-product-image"><img src={product.image} alt={product.name} loading="lazy"/><span>DEMONSTRAÇÃO</span></div>
          <div className="tz-product-info"><small>{product.category}</small><h3>{product.name}</h3><p>{product.description}</p><div className="tz-product-bottom"><b>{money(product.price)}</b><button onClick={() => { addToCart(product.id); setCartOpen(true); }}><Plus size={15}/> ADICIONAR</button></div></div>
        </article>)}</div> : <div className="tz-catalog-empty"><div className="tz-empty-icon"><Search size={30}/></div><h3>Nenhum produto encontrado.</h3><p>Tente outro termo ou escolha uma categoria diferente.</p></div>}
        <p className="tz-demo-note">Produtos e preços ilustrativos para demonstração. Consulte a loja para confirmar disponibilidade, especificações e valores atuais.</p>
      </section>

      <section className="tz-feature-banner" id="novidades">
        <div className="tz-feature-halo" /><div className="tz-feature-copy"><div className="tz-eyebrow">A PRÓXIMA GERAÇÃO COMEÇA AQUI</div><h2>Conecte-se ao<br /><span>que vem depois.</span></h2><p>Explore a curadoria TechZone e encontre tecnologia para ir além.</p><button className="tz-primary-btn" onClick={scrollToCatalog}>DESCOBRIR PRODUTOS <ArrowUpRight size={18} /></button></div>
        <div className="tz-feature-art"><div className="tz-feature-orbit" /><div className="tz-feature-core"><Cpu size={72} /></div><span>TZ / FUTURE SYSTEMS</span></div>
      </section>

      <footer className="tz-footer"><a className="tz-logo" href="#"><span className="tz-logo-icon"><Cpu size={22} /></span><span>TECH<span>ZONE</span><small>STORE / DIGITAL EXPERIENCE</small></span></a><p>Tecnologia que move o seu mundo.</p><small>© 2026 TECHZONE STORE. TODOS OS DIREITOS RESERVADOS.</small></footer>
      <a className="tz-whatsapp" href="https://wa.me/5562994897943?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20os%20produtos%20da%20TechZone%20Store." target="_blank" rel="noreferrer" aria-label="WhatsApp"><ShoppingBag size={23} /></a>
      {cartOpen && <div className="tz-drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="tz-cart-drawer" onClick={(event) => event.stopPropagation()}><div className="tz-drawer-head"><div><div className="tz-eyebrow">SUA COMPRA</div><h2>Sacola <span>({cartCount})</span></h2></div><button onClick={() => setCartOpen(false)} aria-label="Fechar sacola"><X /></button></div>
        {cart.length === 0 ? <div className="tz-cart-empty"><ShoppingBag size={35}/><h3>Sua sacola está vazia</h3><p>Adicione produtos do catálogo para montar seu pedido.</p><button className="tz-primary-btn" onClick={() => { setCartOpen(false); scrollToCatalog(); }}>EXPLORAR PRODUTOS</button></div> : <>
          <div className="tz-cart-lines">{cart.map((item) => { const product = products.find((p) => p.id === item.id)!; return <div className="tz-cart-line" key={item.id}><div><b>{product.name}</b><small>{money(product.price)} cada</small></div><div className="tz-cart-qty"><button onClick={() => updateQuantity(item.id,-1)} aria-label="Diminuir"><Minus size={13}/></button>{item.quantity}<button onClick={() => updateQuantity(item.id,1)} aria-label="Aumentar"><Plus size={13}/></button></div></div>; })}</div>
          <div className="tz-cart-total"><span>Total ilustrativo</span><b>{money(cartTotal)}</b></div>
          <div className="tz-checkout-form"><label>Seu nome<input value={customer.name} onChange={(e) => setCustomer({...customer,name:e.target.value})} placeholder="Nome completo"/></label><label>WhatsApp<input value={customer.phone} onChange={(e) => setCustomer({...customer,phone:e.target.value})} placeholder="(00) 00000-0000"/></label><label>Recebimento<select value={customer.fulfillment} onChange={(e) => setCustomer({...customer,fulfillment:e.target.value})}><option>Entrega</option><option>Retirada</option></select></label>{customer.fulfillment === "Entrega" && <label>Endereço<input value={customer.address} onChange={(e) => setCustomer({...customer,address:e.target.value})} placeholder="Rua, número, bairro e cidade"/></label>}
          {orderError && <p role="alert">{orderError}</p>}<button className="tz-primary-btn" onClick={sendOrder}>ENVIAR PEDIDO PELO WHATSAPP <ArrowUpRight size={16}/></button><small>Pedido enviado para confirmação manual. Não há cobrança online nesta demonstração.</small></div>
        </>}</aside></div>}
    </main>
  );
}
