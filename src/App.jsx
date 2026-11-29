import { useMemo, useState } from 'react'
import { productsList } from './data/products'

const FALLBACK_IMAGE = 'https://placehold.co/600x600/520C17/D4AF37?text=Cueros+y+Afines'
const WHATSAPP_NUMBER = '51987654321'

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#catalogo', label: 'Catálogo Completo' },
  { href: '#materiales', label: 'Cuero & Textiles' },
  { href: '#cotizador', label: 'Cotizador Vivo' },
  { href: '#contacto', label: 'Taller & Contacto' },
]

const CATEGORIES = [
  { id: 'all', label: 'Todos los Artículos' },
  { id: 'carteras', label: 'Carteras', icon: 'fa-solid fa-bag-shopping mr-1 text-dorado-dark' },
  { id: 'mochilas', label: 'Mochilas', icon: 'fa-solid fa-user-ninja mr-1 text-dorado-dark' },
  { id: 'calzado', label: 'Calzado', icon: 'fa-solid fa-shoe-prints mr-1 text-dorado-dark' },
  { id: 'correas', label: 'Correas', icon: 'fa-solid fa-ring mr-1 text-dorado-dark' },
  { id: 'billeteras', label: 'Billeteras', icon: 'fa-solid fa-wallet mr-1 text-dorado-dark' },
  { id: 'morrales', label: 'Morrales', icon: 'fa-solid fa-briefcase mr-1 text-dorado-dark' },
  { id: 'monederos', label: 'Monederos', icon: 'fa-solid fa-coins mr-1 text-dorado-dark' },
]

const GENDERS = [
  { id: 'all', label: 'Todos' },
  { id: 'dama', label: 'Dama', icon: 'fa-solid fa-venus mr-1 text-pink-600' },
  { id: 'caballero', label: 'Caballero', icon: 'fa-solid fa-mars mr-1 text-blue-600' },
  { id: 'unisex', label: 'Unisex' },
]

const MATERIALS = [
  { id: 'all', label: 'Todos' },
  { id: 'cuero', label: '100% Cuero Genuino' },
  { id: 'textil-cuero', label: 'Tela Textil + Cuero' },
]

const CALC_PRODUCTS = [
  { value: 'cartera', label: 'Cartera Fina (Base S/. 180)', base: 180 },
  { value: 'mochila', label: 'Mochila (Base S/. 160)', base: 160 },
  { value: 'calzado', label: 'Calzado / Zapato (Base S/. 220)', base: 220 },
  { value: 'correa', label: 'Correa (Base S/. 55)', base: 55 },
  { value: 'billetera', label: 'Billetera (Base S/. 48)', base: 48 },
  { value: 'morral', label: 'Morral (Base S/. 130)', base: 130 },
  { value: 'monedero', label: 'Monedero (Base S/. 35)', base: 35 },
]

const CALC_MATERIALS = [
  { value: 'cuero', label: '100% Cuero Genuino Vacuno', mult: 1 },
  { value: 'textil-cuero', label: 'Tela Textil + Cuero Combinado (-15%)', mult: 0.85 },
]

const CALC_ENGRAVINGS = [
  { value: 'no', label: 'Sin Grabado', add: 0 },
  { value: 'si', label: 'Con Iniciales Grabadas (+ S/. 15.00)', add: 15 },
]

const formatPrice = (value) => `S/. ${value.toFixed(2)}`

const openWhatsApp = (message) => {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
}

const handleImageError = (event) => {
  if (!event.currentTarget.src.includes('placehold.co')) {
    event.currentTarget.src = FALLBACK_IMAGE
  }
}

function Icon({ className }) {
  return <i className={className} aria-hidden="true" />
}

function Header({ cartCount, onOpenCart }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-vino-dark/95 backdrop-blur-md border-b border-dorado/30 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-dorado to-dorado-dark flex items-center justify-center text-vino-dark shadow-lg shadow-dorado/20 group-hover:scale-105 transition-transform">
              <Icon className="fa-solid fa-crown text-xl" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white block leading-none">
                CUEROS <span className="text-dorado">&</span> AFINES
              </span>
              <span className="text-[10px] uppercase tracking-widest text-crema-accent font-medium">Confección & Marroquinería Fine</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-crema hover:text-dorado transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              id="btn-cart-drawer"
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-crema text-negro font-bold hover:bg-dorado transition-all flex items-center gap-2 shadow-lg group"
            >
              <Icon className="fa-solid fa-briefcase text-vino text-lg group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Mi Cotización</span>
              <span id="cart-badge" className="bg-vino text-white text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center border border-dorado">
                {cartCount}
              </span>
            </button>

            <button
              id="btn-menu-mobile"
              onClick={() => setMobileOpen((open) => !open)}
              className="md:hidden p-2.5 rounded-xl bg-vino-light text-crema hover:text-dorado"
            >
              <Icon className="fa-solid fa-bars text-xl" />
            </button>
          </div>
        </div>
      </div>

      <div className={`${mobileOpen ? '' : 'hidden '}md:hidden bg-vino-dark border-b border-dorado/30 px-4 py-4 space-y-3`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-base font-medium text-crema hover:text-dorado"
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="relative py-16 lg:py-24 overflow-hidden border-b border-dorado/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-crema/10 border border-dorado/40 text-dorado text-xs font-bold uppercase tracking-widest shadow-md">
              <Icon className="fa-solid fa-gem text-dorado" /> Taller Artesanal de Marroquinería
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
              Arte & Elegancia en <span className="text-transparent bg-clip-text bg-gradient-to-r from-dorado-light via-dorado to-amber-200">Cuero Genuino</span> y Textiles Exclusivos
            </h1>

            <div className="card-cream p-6 rounded-2xl space-y-3">
              <p className="text-negro font-medium text-base sm:text-lg leading-relaxed">
                Especialistas en la confección de <strong>carteras, mochilas, calzado, correas, billeteras, morrales y monederos</strong>. Diseños para <strong>Dama y Caballero</strong> combinando la resistencia del cuero vacuno legítimo con finas telas textiles seleccionadas.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <a href="#catalogo" className="px-6 py-3 rounded-xl bg-negro text-white font-bold text-xs uppercase tracking-wider hover:bg-vino transition-colors shadow-md flex items-center gap-2">
                  <Icon className="fa-solid fa-layer-group text-dorado" /> Explorar Catálogo
                </a>
                <a href="#cotizador" className="px-6 py-3 rounded-xl bg-vino text-white font-bold text-xs uppercase tracking-wider border border-dorado hover:bg-vino-light transition-colors shadow-md flex items-center gap-2">
                  <Icon className="fa-solid fa-calculator text-dorado" /> Cotizar Pedido
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-2 text-center max-w-lg mx-auto lg:mx-0">
              <div className="p-3 rounded-xl bg-vino-dark/80 border border-dorado/30">
                <span className="block text-2xl font-serif font-bold text-dorado">100%</span>
                <span className="text-xs text-crema-accent">Cuero Legítimo</span>
              </div>
              <div className="p-3 rounded-xl bg-vino-dark/80 border border-dorado/30">
                <span className="block text-2xl font-serif font-bold text-dorado">Dama &</span>
                <span className="text-xs text-crema-accent">Caballero</span>
              </div>
              <div className="p-3 rounded-xl bg-vino-dark/80 border border-dorado/30">
                <span className="block text-2xl font-serif font-bold text-dorado">Textil+</span>
                <span className="text-xs text-crema-accent">Cuero Fusiones</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-dorado via-vino-light to-dorado opacity-50 blur-xl"></div>
              <div className="relative card-cream p-4 rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80"
                  alt="Colección Cueros y Afines"
                  onError={handleImageError}
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl border border-crema-border"
                />
                <div className="mt-4 p-4 rounded-xl bg-vino text-white flex items-center justify-between border border-dorado/40">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-dorado">Garantía de Taller</p>
                    <p className="text-sm font-semibold">Costuras Reforzadas & Herrajes Antioxidantes</p>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-dorado text-vino flex items-center justify-center font-bold text-lg">
                    <Icon className="fa-solid fa-award" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product, onAddToQuote, onQuickView }) {
  return (
    <div className="card-cream card-cream-hover rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300">
      <div className="relative h-56 bg-white overflow-hidden border-b border-crema-border">
        <img
          src={product.img}
          alt={product.name}
          onError={handleImageError}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-vino text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider border border-dorado">
          {product.badge}
        </span>
        <button
          onClick={() => onQuickView(product.id)}
          className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white text-negro hover:bg-vino hover:text-white flex items-center justify-center shadow-lg transition-colors"
          title="Vista Rápida"
        >
          <Icon className="fa-solid fa-eye text-xs" />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-[10px] font-extrabold text-vino uppercase mb-1">
            <span>{product.gender}</span>
            <span>{product.category}</span>
          </div>
          <h3 className="font-serif font-bold text-lg text-negro line-clamp-1">{product.name}</h3>
          <p className="text-xs text-negro-muted line-clamp-2 mt-1 font-medium">{product.desc}</p>
        </div>

        <div className="pt-3 border-t border-crema-border flex items-center justify-between">
          <div>
            <span className="text-[9px] uppercase font-bold text-negro-muted block">Precio Ref.</span>
            <span className="text-lg font-serif font-extrabold text-negro">{formatPrice(product.price)}</span>
          </div>
          <button
            onClick={() => onAddToQuote(product.id)}
            className="px-3.5 py-2 bg-vino hover:bg-vino-light text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors flex items-center gap-1.5"
          >
            <Icon className="fa-solid fa-plus text-dorado" /> Cotizar
          </button>
        </div>
      </div>
    </div>
  )
}

function Catalog({
  activeCategory,
  setActiveCategory,
  activeGender,
  setActiveGender,
  activeMaterial,
  setActiveMaterial,
  searchQuery,
  setSearchQuery,
  sortOption,
  setSortOption,
  products,
  onAddToQuote,
  onQuickView,
}) {
  const resetFilters = () => {
    setActiveCategory('all')
    setActiveGender('all')
    setActiveMaterial('all')
    setSearchQuery('')
    setSortOption('default')
  }

  return (
    <section id="catalogo" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-dorado bg-vino-dark px-3 py-1 rounded-full border border-dorado/30">Nuestros Productos</span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">
          Catálogo de Confección & Artículos
        </h2>
        <p className="text-crema-accent text-sm sm:text-base">
          Selecciona y combina filtros para encontrar carteras, mochilas, calzado, correas, billeteras, morrales o monederos.
        </p>
      </div>

      <div className="card-cream rounded-2xl p-6 mb-10 space-y-6 shadow-2xl">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Icon className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-negro-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Buscar cartera, mocasín, billetera, textil..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-crema-border text-negro font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-vino"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <label className="text-xs font-bold uppercase text-negro">Ordenar por:</label>
            <select
              value={sortOption}
              onChange={(event) => setSortOption(event.target.value)}
              className="px-3 py-2.5 rounded-xl bg-white border border-crema-border text-negro font-bold text-xs focus:outline-none focus:ring-2 focus:ring-vino"
            >
              <option value="default">Recomendados</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
              <option value="name-asc">Nombre (A-Z)</option>
            </select>
          </div>
        </div>

        <hr className="border-crema-border" />

        <div>
          <span className="block text-xs font-extrabold uppercase tracking-wider text-negro mb-3">
            <Icon className="fa-solid fa-tags text-vino" /> Categoría de Artículo:
          </span>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`cat-btn px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === category.id
                    ? 'bg-vino text-white shadow-md'
                    : 'bg-white text-negro border border-crema-border hover:bg-vino hover:text-white'
                }`}
              >
                {category.icon && <Icon className={category.icon} />}
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-3 rounded-xl border border-crema-border">
            <span className="block text-xs font-extrabold uppercase tracking-wider text-negro mb-2">Público Destinado:</span>
            <div className="flex gap-2">
              {GENDERS.map((gender) => (
                <button
                  key={gender.id}
                  onClick={() => setActiveGender(gender.id)}
                  className={`gender-btn flex-1 py-2 px-3 rounded-lg text-xs font-bold text-center ${
                    activeGender === gender.id
                      ? 'bg-vino text-white'
                      : 'bg-crema text-negro border border-crema-border hover:bg-vino hover:text-white'
                  }`}
                >
                  {gender.icon && <Icon className={gender.icon} />}
                  {gender.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-3 rounded-xl border border-crema-border">
            <span className="block text-xs font-extrabold uppercase tracking-wider text-negro mb-2">Composición del Material:</span>
            <div className="flex gap-2">
              {MATERIALS.map((material) => (
                <button
                  key={material.id}
                  onClick={() => setActiveMaterial(material.id)}
                  className={`mat-btn flex-1 py-2 px-3 rounded-lg text-xs font-bold text-center ${
                    activeMaterial === material.id
                      ? 'bg-vino text-white'
                      : 'bg-crema text-negro border border-crema-border hover:bg-vino hover:text-white'
                  }`}
                >
                  {material.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToQuote={onAddToQuote} onQuickView={onQuickView} />
          ))}
        </div>
      ) : (
        <div className="card-cream text-center py-16 rounded-2xl">
          <Icon className="fa-solid fa-box-open text-5xl text-vino mb-3" />
          <h3 className="font-serif text-2xl font-bold text-negro">No se encontraron artículos</h3>
          <p className="text-negro-muted text-sm mt-1">Prueba seleccionando otra combinación de categoría, público o material.</p>
          <button
            onClick={resetFilters}
            className="mt-4 px-6 py-2.5 bg-vino text-white font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-vino-light transition-all shadow-md"
          >
            Restablecer Filtros
          </button>
        </div>
      )}
    </section>
  )
}

function Materials() {
  const items = [
    {
      icon: 'fa-solid fa-shield-halved',
      title: '100% Cuero Vacuno Seleccionado',
      desc: 'Cueros de grano entero curtidos vegetalmente o al cromo. Ofrecen suavidad al tacto, flexibilidad inigualable y ese aroma inconfundible del cuero legítimo que mejora con los años.',
      tag: 'Excelente Durabilidad',
    },
    {
      icon: 'fa-solid fa-layer-group',
      title: 'Telas Textiles + Apliques en Cuero',
      desc: 'Combinación de lonas Canvas impermeables, telas Jacquard con patrones étnicos o modernos, reforzadas con solapas, correas y esquineros de cuero natural para mayor firmeza.',
      tag: 'Diseños Ligeros & Modernos',
    },
    {
      icon: 'fa-solid fa-screwdriver-wrench',
      title: 'Herrajes & Costura de Alta Resistencia',
      desc: 'Costuras reforzadas con hilo de nylon encerado n° 40 o 60. Remaches, hebillas y cremalleras de bronce o níquel resistentes al desgaste e hidratación periódica de cuero.',
      tag: 'Acabados de Exportación',
    },
  ]

  return (
    <section id="materiales" className="py-16 bg-vino-dark border-y border-dorado/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-dorado">Calidad Garantizada</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1 mb-3">
            Nuestra Materia Prima & Fusión Textil
          </h2>
          <p className="text-crema-accent text-sm sm:text-base">
            Seleccionamos minuciosamente cada piel vacuna y cada rollo de tela textil para lograr artículos de máxima durabilidad y estética superior.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item) => (
            <div key={item.title} className="card-cream p-6 rounded-2xl space-y-4 shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-vino text-dorado flex items-center justify-center text-2xl shadow-lg border border-dorado/40">
                <Icon className={item.icon} />
              </div>
              <h3 className="font-serif font-bold text-xl text-negro">{item.title}</h3>
              <p className="text-negro-muted text-xs leading-relaxed">{item.desc}</p>
              <span className="inline-block text-[11px] font-extrabold uppercase bg-vino/10 text-vino px-3 py-1 rounded-md">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function QuoteSection({
  monogram,
  setMonogram,
  calcProduct,
  setCalcProduct,
  calcGender,
  setCalcGender,
  calcMaterial,
  setCalcMaterial,
  calcEngraving,
  setCalcEngraving,
  calcQty,
  setCalcQty,
}) {
  const product = CALC_PRODUCTS.find((item) => item.value === calcProduct) ?? CALC_PRODUCTS[0]
  const material = CALC_MATERIALS.find((item) => item.value === calcMaterial) ?? CALC_MATERIALS[0]
  const engraving = CALC_ENGRAVINGS.find((item) => item.value === calcEngraving) ?? CALC_ENGRAVINGS[0]
  const gender = { dama: 'Para Dama', caballero: 'Para Caballero', unisex: 'Estilo Unisex' }[calcGender]
  const parsedQty = Number.parseInt(calcQty, 10)
  const qty = Number.isFinite(parsedQty) && parsedQty > 0 ? parsedQty : 1
  const isWholesale = qty >= 12
  let unitPrice = product.base * material.mult + engraving.add
  if (isWholesale) unitPrice *= 0.85
  const total = unitPrice * qty

  const monogramPreview = monogram ? monogram.toUpperCase().split('').join(' . ') : 'A . B . C .'

  const sendQuote = () => {
    const message =
      `Hola Cuero & Afines, deseo realizar el siguiente pedido cotizado desde la web:\n\n` +
      `• *Artículo:* ${product.label}\n` +
      `• *Material:* ${material.label}\n` +
      `• *Grabado:* ${engraving.label} (Iniciales: ${monogram})\n` +
      `• *Cantidad:* ${qty} unidades\n` +
      `• *Cotización Estimada:* ${formatPrice(total)}\n\n` +
      `¿Me confirman tiempos de elaboración y detalles de envío?`
    openWhatsApp(message)
  }

  return (
    <section id="cotizador" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-dorado bg-vino-dark px-3 py-1 rounded-full border border-dorado/30">Personalización</span>
            <h2 className="font-serif text-3xl font-bold text-white mt-2">
              Simulador de Grabado & Pedidos Especiales
            </h2>
            <p className="text-crema-accent text-sm mt-2">
              Personaliza tus carteras, billeteras o morrales con iniciales o nombres grabados térmicamente sobre cuero genuino. Ideal para regalos ejecutivos o corporativos.
            </p>
          </div>

          <div className="card-cream p-6 rounded-2xl space-y-4 shadow-2xl">
            <h3 className="font-serif font-bold text-lg text-negro flex items-center justify-between">
              <span>Simulador de Grabado Térmico</span>
              <Icon className="fa-solid fa-stamp text-vino" />
            </h3>

            <div className="leather-emboss rounded-xl h-36 flex flex-col items-center justify-center p-4 text-center border-2 border-dorado/50">
              <span className="text-[10px] text-amber-200 uppercase tracking-widest mb-1">CUEROS & AFINES - PERÚ</span>
              <div className="text-emboss font-serif text-3xl font-extrabold tracking-widest uppercase my-1">
                {monogramPreview}
              </div>
              <span className="text-[9px] text-amber-100 font-serif italic">Grabado a Fuego Garantizado</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-negro uppercase mb-1">Ingresa tus Iniciales o Nombre:</label>
              <input
                type="text"
                value={monogram}
                maxLength={12}
                onChange={(event) => setMonogram(event.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-crema-border text-negro font-mono text-center tracking-widest font-bold focus:outline-none focus:ring-2 focus:ring-vino"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="card-cream p-6 sm:p-8 rounded-2xl shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-crema-border pb-4">
              <div>
                <h3 className="font-serif text-2xl font-bold text-negro">Cotizador Automático en Vivo</h3>
                <p className="text-xs text-negro-muted">Configura tu modelo ideal y obtén un estimado al instante.</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-vino text-dorado flex items-center justify-center text-xl shadow">
                <Icon className="fa-solid fa-calculator" />
              </div>
            </div>

            <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase text-negro mb-1">Tipo de Artículo:</label>
                  <select
                    value={calcProduct}
                    onChange={(event) => setCalcProduct(event.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-crema-border text-negro font-bold text-xs focus:outline-none focus:ring-2 focus:ring-vino"
                  >
                    {CALC_PRODUCTS.map((item) => (
                      <option key={item.value} value={item.value}>{item.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase text-negro mb-1">Público / Género:</label>
                  <select
                    value={calcGender}
                    onChange={(event) => setCalcGender(event.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-crema-border text-negro font-bold text-xs focus:outline-none focus:ring-2 focus:ring-vino"
                  >
                    <option value="dama">Para Dama</option>
                    <option value="caballero">Para Caballero</option>
                    <option value="unisex">Estilo Unisex</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase text-negro mb-1">Material Predominante:</label>
                  <select
                    value={calcMaterial}
                    onChange={(event) => setCalcMaterial(event.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-crema-border text-negro font-bold text-xs focus:outline-none focus:ring-2 focus:ring-vino"
                  >
                    {CALC_MATERIALS.map((item) => (
                      <option key={item.value} value={item.value}>{item.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase text-negro mb-1">Servicio de Grabado:</label>
                  <select
                    value={calcEngraving}
                    onChange={(event) => setCalcEngraving(event.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-crema-border text-negro font-bold text-xs focus:outline-none focus:ring-2 focus:ring-vino"
                  >
                    {CALC_ENGRAVINGS.map((item) => (
                      <option key={item.value} value={item.value}>{item.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase text-negro mb-1">Cantidad de Unidades:</label>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={calcQty}
                    onChange={(event) => setCalcQty(event.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-crema-border text-negro font-bold text-xs focus:outline-none focus:ring-2 focus:ring-vino"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase text-negro mb-1">Tipo de Compra:</label>
                  <div className="px-4 py-2.5 rounded-xl bg-vino/10 text-vino font-extrabold text-xs flex items-center justify-between">
                    {isWholesale ? (
                      <>
                        <span>Precio Mayorista (-15%)</span>
                        <Icon className="fa-solid fa-boxes-packing" />
                      </>
                    ) : (
                      <>
                        <span>Compra al Detalle</span>
                        <Icon className="fa-solid fa-shopping-bag" />
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-crema-border flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-negro-muted uppercase block">Cotización Estimada</span>
                  <span className="font-serif text-3xl font-extrabold text-vino">{formatPrice(total)}</span>
                </div>
                <button
                  type="button"
                  onClick={sendQuote}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors flex items-center gap-2"
                >
                  <Icon className="fa-brands fa-whatsapp text-base" /> Solicitar por WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection({ showToast }) {
  const initialForm = { name: '', phone: '', interest: 'compra', message: '' }
  const [form, setForm] = useState(initialForm)

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    showToast('¡Mensaje enviado con éxito al taller! Nos comunicaremos contigo.')
    setForm(initialForm)
  }

  const contactCards = [
    {
      icon: 'fa-solid fa-location-dot',
      title: 'Dirección del Taller',
      text: 'Av. Prolongación Marroquinería 845, Sector Industrial, Lima, Perú',
    },
    {
      icon: 'fa-solid fa-phone',
      title: 'Teléfonos Directos',
      text: '+51 987 654 321 / +51 912 345 678',
    },
    {
      icon: 'fa-solid fa-envelope',
      title: 'Correo Electrónico',
      text: 'contacto@cuerosyafines.pe',
    },
  ]

  return (
    <section id="contacto" className="py-16 bg-vino-dark border-t border-dorado/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-dorado bg-vino px-3 py-1 rounded-full border border-dorado/30">Ubicación y Pedidos</span>
              <h2 className="font-serif text-3xl font-bold text-white mt-2">Visita Nuestro Taller</h2>
              <p className="text-crema-accent text-sm mt-2">
                Atendemos consultas al por menor, pedidos corporativos para empresas y envíos a todo el país.
              </p>
            </div>

            <div className="space-y-4">
              {contactCards.map((card) => (
                <div key={card.title} className="card-cream p-4 rounded-xl flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-vino text-dorado flex items-center justify-center shrink-0 font-bold">
                    <Icon className={card.icon} />
                  </div>
                  <div>
                    <h4 className="font-bold text-negro text-sm">{card.title}</h4>
                    <p className="text-negro-muted text-xs">{card.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="card-cream p-6 sm:p-8 rounded-2xl shadow-2xl space-y-4">
              <h3 className="font-serif text-2xl font-bold text-negro mb-1">Enviar Consulta al Taller</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-negro mb-1">Tu Nombre Completo *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Ej. Ana María Torres"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-crema-border text-negro text-xs font-bold focus:outline-none focus:ring-2 focus:ring-vino"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-negro mb-1">Teléfono / WhatsApp *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Ej. 987654321"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-crema-border text-negro text-xs font-bold focus:outline-none focus:ring-2 focus:ring-vino"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-negro mb-1">Tipo de Interés</label>
                <select
                  name="interest"
                  value={form.interest}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-crema-border text-negro text-xs font-bold focus:outline-none focus:ring-2 focus:ring-vino"
                >
                  <option value="compra">Compra de Artículos en Stock</option>
                  <option value="corporativo">Pedido Corporativo / Grabado de Logo</option>
                  <option value="mayorista">Distribución / Venta al por Mayor</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-negro mb-1">Mensaje o Detalle del Pedido *</label>
                <textarea
                  rows="4"
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Escribe aquí los modelos de carteras, mochilas, calzado o correas que necesitas..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-crema-border text-negro text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-vino"
                />
              </div>

              <button type="submit" className="w-full py-3.5 bg-vino hover:bg-vino-light text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2">
                <Icon className="fa-solid fa-paper-plane text-dorado" /> Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-vino-deep border-t border-dorado/30 text-crema-accent py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-dorado text-vino flex items-center justify-center font-bold">
              <Icon className="fa-solid fa-crown" />
            </div>
            <div>
              <span className="font-serif text-lg font-bold text-white">CUEROS & AFINES</span>
              <p className="text-[11px] text-crema-accent">© 2026 Todos los derechos reservados. Marroquinería Fina.</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {['fa-facebook-f', 'fa-instagram', 'fa-whatsapp'].map((icon) => (
              <a
                key={icon}
                href="#"
                className="w-9 h-9 rounded-full bg-vino-dark border border-dorado/40 hover:bg-dorado hover:text-vino flex items-center justify-center transition-colors"
              >
                <Icon className={`fa-brands ${icon} text-xs`} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

function CartDrawer({ open, onClose, cart, cartTotal, onChangeQty, onRemove, onSend }) {
  return (
    <div className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-50 ${open ? '' : 'hidden'}`}>
      <div className="fixed inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md card-cream shadow-2xl flex flex-col">
          <div className="p-6 bg-vino text-white flex items-center justify-between border-b border-dorado/40">
            <div className="flex items-center gap-2">
              <Icon className="fa-solid fa-briefcase text-dorado text-xl" />
              <h3 className="font-serif text-xl font-bold">Mi Lista de Cotización</h3>
            </div>
            <button
              id="btn-close-cart"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-vino-dark text-crema hover:text-dorado flex items-center justify-center"
            >
              <Icon className="fa-solid fa-xmark" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-12 text-negro-muted">
                <Icon className="fa-solid fa-briefcase text-4xl mb-2 text-vino" />
                <p className="text-xs font-bold">Tu lista de cotización está vacía.</p>
                <p className="text-[11px] mt-1">Explora el catálogo y añade carteras, morrales o accesorios.</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="bg-white p-3 rounded-xl border border-crema-border flex items-center gap-3">
                  <img src={item.img} alt={item.name} onError={handleImageError} className="w-12 h-12 object-cover rounded-lg shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-negro truncate">{item.name}</h4>
                    <span className="text-[11px] font-serif font-extrabold text-vino">{formatPrice(item.price)} c/u</span>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() => onChangeQty(item.id, -1)}
                        className="w-5 h-5 rounded bg-vino text-white font-bold text-xs flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold text-negro">{item.qty}</span>
                      <button
                        onClick={() => onChangeQty(item.id, 1)}
                        className="w-5 h-5 rounded bg-vino text-white font-bold text-xs flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button onClick={() => onRemove(item.id)} className="text-negro-muted hover:text-vino text-sm p-1">
                    <Icon className="fa-solid fa-trash" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="p-6 bg-white border-t border-crema-border space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase text-negro">Subtotal Referencial:</span>
              <span className="font-serif text-2xl font-extrabold text-vino">{formatPrice(cartTotal)}</span>
            </div>
            <button
              onClick={onSend}
              className="w-full py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              <Icon className="fa-brands fa-whatsapp text-lg" /> Enviar Lista por WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function QuickViewModal({ product, onClose, onAdd }) {
  if (!product) return null

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="card-cream max-w-2xl w-full rounded-3xl p-6 sm:p-8 relative shadow-2xl overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-vino text-white flex items-center justify-center hover:bg-vino-light"
        >
          <Icon className="fa-solid fa-xmark" />
        </button>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div className="rounded-2xl overflow-hidden bg-white border border-crema-border">
            <img src={product.img} alt={product.name} onError={handleImageError} className="w-full h-64 object-cover" />
          </div>
          <div className="space-y-4">
            <span className="bg-vino text-white text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider">
              {product.badge}
            </span>
            <h3 className="font-serif text-2xl font-bold text-negro">{product.name}</h3>
            <p className="text-xs text-negro-muted font-medium leading-relaxed">{product.desc}</p>

            <div className="pt-2 border-t border-crema-border space-y-1 text-xs font-bold text-negro">
              <p><span className="text-negro-muted">Público:</span> {product.gender}</p>
              <p><span className="text-negro-muted">Categoría:</span> {product.category}</p>
            </div>

            <div className="flex items-center justify-between pt-3">
              <span className="font-serif text-2xl font-extrabold text-vino">{formatPrice(product.price)}</span>
              <button
                onClick={() => {
                  onAdd(product.id)
                  onClose()
                }}
                className="px-5 py-2.5 bg-vino hover:bg-vino-light text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md"
              >
                Añadir a Cotización
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Toasts({ toasts }) {
  return (
    <div className="fixed top-24 right-5 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div key={toast.id} className="bg-vino text-white px-4 py-3 rounded-xl shadow-2xl border border-dorado text-xs font-bold flex items-center gap-2 animate-bounce">
          <Icon className="fa-solid fa-circle-check text-dorado" /> {toast.message}
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeGender, setActiveGender] = useState('all')
  const [activeMaterial, setActiveMaterial] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOption, setSortOption] = useState('default')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [quickViewId, setQuickViewId] = useState(null)
  const [monogram, setMonogram] = useState('C.A.G.')
  const [calcProduct, setCalcProduct] = useState('cartera')
  const [calcGender, setCalcGender] = useState('dama')
  const [calcMaterial, setCalcMaterial] = useState('cuero')
  const [calcEngraving, setCalcEngraving] = useState('no')
  const [calcQty, setCalcQty] = useState('1')
  const [toasts, setToasts] = useState([])

  const filteredProducts = useMemo(() => {
    const query = searchQuery.toLowerCase()
    const result = productsList.filter((item) => {
      const matchCategory = activeCategory === 'all' || item.category === activeCategory
      const matchGender = activeGender === 'all' || item.gender === activeGender
      const matchMaterial = activeMaterial === 'all' || item.material === activeMaterial
      const matchSearch = item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)
      return matchCategory && matchGender && matchMaterial && matchSearch
    })

    if (sortOption === 'price-asc') result.sort((a, b) => a.price - b.price)
    if (sortOption === 'price-desc') result.sort((a, b) => b.price - a.price)
    if (sortOption === 'name-asc') result.sort((a, b) => a.name.localeCompare(b.name))

    return result
  }, [activeCategory, activeGender, activeMaterial, searchQuery, sortOption])

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const quickViewProduct = productsList.find((item) => item.id === quickViewId)

  const showToast = (message) => {
    const id = `${Date.now()}-${Math.random()}`
    setToasts((current) => [...current, { id, message }])
    setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, 3200)
  }

  const addToQuote = (id) => {
    const product = productsList.find((item) => item.id === id)
    if (!product) return

    setCart((current) => {
      const existing = current.find((item) => item.id === id)
      if (existing) {
        return current.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
      }
      return [...current, { ...product, qty: 1 }]
    })
    showToast(`"${product.name}" agregado a tu cotización.`)
  }

  const changeCartQty = (id, delta) => {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    )
  }

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id))
  }

  const sendCartWhatsApp = () => {
    if (cart.length === 0) {
      showToast('Añade artículos a la cotización primero.')
      return
    }

    let message = 'Hola Cuero & Afines, me gustaría solicitar cotización para los siguientes artículos:\n\n'
    cart.forEach((item, index) => {
      message += `${index + 1}. *${item.name}* [${item.badge}] x${item.qty} = ${formatPrice(item.price * item.qty)}\n`
    })
    message += `\n*Monto Referencial Total: ${formatPrice(cartTotal)}*\n\nQuedo a la espera de su confirmación. ¡Muchas gracias!`
    openWhatsApp(message)
  }

  return (
    <div className="bg-wine-pattern min-h-screen flex flex-col antialiased selection:bg-dorado selection:text-negro">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-grow">
        <Hero />
        <Catalog
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          activeGender={activeGender}
          setActiveGender={setActiveGender}
          activeMaterial={activeMaterial}
          setActiveMaterial={setActiveMaterial}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortOption={sortOption}
          setSortOption={setSortOption}
          products={filteredProducts}
          onAddToQuote={addToQuote}
          onQuickView={setQuickViewId}
        />
        <Materials />
        <QuoteSection
          monogram={monogram}
          setMonogram={setMonogram}
          calcProduct={calcProduct}
          setCalcProduct={setCalcProduct}
          calcGender={calcGender}
          setCalcGender={setCalcGender}
          calcMaterial={calcMaterial}
          setCalcMaterial={setCalcMaterial}
          calcEngraving={calcEngraving}
          setCalcEngraving={setCalcEngraving}
          calcQty={calcQty}
          setCalcQty={setCalcQty}
        />
        <ContactSection showToast={showToast} />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        cartTotal={cartTotal}
        onChangeQty={changeCartQty}
        onRemove={removeFromCart}
        onSend={sendCartWhatsApp}
      />

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewId(null)} onAdd={addToQuote} />

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola, quisiera cotizar artículos en cuero y textil.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center text-2xl shadow-2xl hover:scale-110 transition-transform"
        title="Consultar por WhatsApp"
      >
        <Icon className="fa-brands fa-whatsapp" />
      </a>

      <Toasts toasts={toasts} />
    </div>
  )
}
