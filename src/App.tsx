
import { useState } from 'react'
import ProductCard from './components/ProductCard'
import { products } from './data/products'
import './App.css'
import Digitalizacion from './components/Digitalizacion'

type Category = 'Encuadernación' | 'Digitalización'

function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<Category | null>(null)

  const filteredProducts = products.filter((product) => {
    if (selectedCategory === 'Encuadernación') {
      return (
        product.category === 'Encuadernación' ||
        product.category === 'Accesorios'
      )
    }
    return product.category === 'Digitalización'
  })

  const abrirWhatsApp = () => {
  const telefono = '573026394790'

  const mensaje =
    'Hola, buen día. Estoy interesado en cotizar ' +
    'un servicio de encuadernación de libros contables. ' +
    '¿Podrían brindarme información sobre las opciones ' +
    'disponibles y sus precios? Muchas gracias.'

  const enlace =
    `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`

  window.open(enlace, '_blank', 'noopener,noreferrer')
  }

  const showCategory = (category: Category) => {
    if (category === 'Encuadernación') {
      setSelectedCategory(null)

      setTimeout(() => {
        document
          .getElementById('contacto')
          ?.scrollIntoView({ behavior: 'smooth' })
      }, 50)

      return
    }

    setSelectedCategory(category)

    setTimeout(() => {
      document
        .getElementById('catalogo')
        ?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }


  return (
    <div className="app">
      <header className="header">
        <a className="logo" href="#inicio">
          <span className="logo-icon">JJ</span>
          <span>Encuadernación John J Ortiz</span>
        </a>

        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main id="inicio">
        {/* PRESENTACIÓN PRINCIPAL */}
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">
              ENCUADERNACIÓN Y DIGITALIZACIÓN
            </span>

            <h1>
              Tus documentos merecen
              <span> la mejor presentación.</span>
            </h1>

            <p>
              Soluciones de encuadernación y digitalización
              para organizar, proteger y presentar tus
              documentos de manera profesional.
            </p>

            <a className="primary-button" href="#servicios">
              Explorar nuestros servicios
            </a>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="book">
              <div className="book-spiral">
                {Array.from({ length: 8 }, (_, i) => (
                  <span key={i}></span>
                ))}
              </div>

              <div className="book-title">JJ</div>
              <div className="book-line"></div>
              <div className="book-line short"></div>

              <div className="book-footer">
                ENCUADERNACIÓN
              </div>
            </div>
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="services">
          <div className="section-heading">
            <span className="eyebrow">LO QUE OFRECEMOS</span>
            <h2>Nuestros servicios</h2>
            <p>
              Selecciona una categoría para conocer
              nuestros productos y servicios.
            </p>
          </div>

          <div className="service-grid">
            
            <article className="service-card">
              <img
                src="/images/LibrosEmpastados.jpg"
                alt="Libros contables encuadernados"
                className="service-image"
                loading="lazy"
              />

              <h3>Encuadernación</h3>

              <p>
                Ofrecemos soluciones de encuadernación para tus
                libros y documentos contables. Cada trabajo tiene
                características diferentes, por eso te invitamos
                a contactarnos para conocer tus necesidades y
                ofrecerte una cotización personalizada, buscando
                la mejor opción para tus libros al mejor precio posible.
              </p>

              
              <button
                type="button"
                className="service-button"
                onClick={() => showCategory('Encuadernación')}
              >
                Cotiza tus libros encuadernados →
              </button>

            </article>

            <article className="service-card">
              <img
                src="/images/digitalizacion.webp"
                alt="Digitalización de documentos contables"
                className="service-image"
                loading="lazy"
              />

              <h3>Digitalización</h3>

              <p>
                Conoce nuestras soluciones para
                transformar documentos físicos
                en archivos digitales.
              </p>

              <button
                type="button"
                className="service-button"
                onClick={() => showCategory('Digitalización')}
              >
                Explorar servicios →
              </button>
            </article>
          </div>
        </section>

        {/* CATÁLOGO DINÁMICO */}
        {selectedCategory && (
          <section id="catalogo" className="products-section">

            <div className="section-heading">
              <span className="eyebrow">
                ENCUADERNACIÓN JOHN J ORTIZ
              </span>

              <h2>{selectedCategory}</h2>

              <button
                type="button"
                className="back-button"
                onClick={() => {
                  setSelectedCategory(null)

                  document
                    .getElementById('servicios')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                ← Volver a categorías
              </button>
            </div>

            {selectedCategory === 'Digitalización' ? (
              <Digitalizacion />
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            )}

          </section>
        )}


        {/* CONTACTO */}
        
      <section id="contacto" className="contact">
        <h2>¿Necesitas una cotización personalizada?</h2>

        <p>
          Cuéntanos qué servicio de encuadernación necesitas
          o qué documentos deseas digitalizar.
          Te ayudaremos a encontrar la mejor solución.
        </p>

        <button
          type="button"
          className="primary-button"
          onClick={abrirWhatsApp}
        >
          Cotizar por WhatsApp →
        </button>
      </section>

      </main>

      <footer className="footer">
        © {new Date().getFullYear()}
        {' '}Encuadernación John J Ortiz
      </footer>
    </div>
  )
}

export default App
