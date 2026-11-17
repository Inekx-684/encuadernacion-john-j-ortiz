
import { useState } from 'react'

const PRECIO_IMAGEN = 140

const tarifas = [
  { talla: 'S', minimo: 180, maximo: 300 },
  { talla: 'M', minimo: 300, maximo: 400 },
  { talla: 'L', minimo: 400, maximo: 600 },
  { talla: 'XL', minimo: 600, maximo: 800 },
]

const pasos = [
  {
    numero: '01',
    titulo: 'Recogida de documentos',
    descripcion:
      'Recogemos el archivo en las instalaciones de tu empresa, sin costo adicional.',
  },
  {
    numero: '02',
    titulo: 'Preparación del archivo',
    descripcion:
      'Organizamos y limpiamos los documentos, retirando ganchos y otros elementos.',
  },
  {
    numero: '03',
    titulo: 'Digitalización y control de calidad',
    descripcion:
      'Escaneamos los documentos y verificamos la calidad de cada página.',
  },
  {
    numero: '04',
    titulo: 'Organización y OCR',
    descripcion:
      'Creamos PDF organizados con reconocimiento de texto para facilitar las búsquedas.',
  },
  {
    numero: '05',
    titulo: 'Índice en Excel',
    descripcion:
      'Entregamos un índice con filtros y enlaces directos a los documentos digitalizados.',
  },
  {
    numero: '06',
    titulo: 'Entrega final',
    descripcion:
      'Entregamos los archivos en USB o disco duro, según la preferencia del cliente.',
  },
]

const formatoCOP = (valor: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)

function Digitalizacion() {
  const [imagenes, setImagenes] = useState(300)
  const [tomos, setTomos] = useState(1)
  const [desempaste, setDesempaste] = useState(false)
  const [destruccion, setDestruccion] = useState(false)

  const subtotal = imagenes * tomos * PRECIO_IMAGEN
  const recargoDesempaste = desempaste ? subtotal * 0.15 : 0
  const recargoDestruccion = destruccion ? subtotal * 0.1 : 0

  const total =
    subtotal + recargoDesempaste + recargoDestruccion

  return (
    <div className="digitalizacion">
      {/* PRESENTACIÓN */}

      <div className="digital-hero">
        <span className="eyebrow">SOLUCIONES DOCUMENTALES</span>

        <h2>Digitalización de archivo contable</h2>

        <p>
          Transformamos tus archivos físicos en documentos
          digitales organizados, seguros y fáciles de consultar.
        </p>

        <div className="digital-experience">
          <div>
            <strong>+40 años</strong>
            <span>Trayectoria en archivo contable</span>
          </div>

          <div>
            <strong>5 años</strong>
            <span>Experiencia en digitalización</span>
          </div>
        </div>
      </div>

      {/* PROCESO */}

      <div className="digital-section">
        <div className="section-heading">
          <span className="eyebrow">NUESTRO PROCESO</span>
          <h2>¿Cómo trabajamos?</h2>
          <p>
            Un proceso organizado para preservar y facilitar
            la consulta de tu información contable.
          </p>
        </div>

        <div className="digital-steps">
          {pasos.map((paso) => (
            <article className="digital-step" key={paso.numero}>
              <span className="digital-step-number">
                {paso.numero}
              </span>

              <h3>{paso.titulo}</h3>
              <p>{paso.descripcion}</p>
            </article>
          ))}
        </div>
      </div>

      {/* BENEFICIOS */}

      <div className="digital-section digital-benefits">
        <div className="section-heading">
          <span className="eyebrow">VENTAJAS</span>
          <h2>Beneficios de digitalizar</h2>
        </div>

        <div className="digital-benefits-grid">
          <article>
            <h3>Organización documental</h3>
            <p>
              Archivos clasificados según la nomenclatura
              de tu empresa, con un índice de consulta.
            </p>
          </article>

          <article>
            <h3>Preservación de documentos</h3>
            <p>
              Contar con copias digitales permite respaldar
              la información frente al deterioro del papel.
            </p>
          </article>

          <article>
            <h3>Ahorro de tiempo</h3>
            <p>
              El reconocimiento de texto OCR facilita
              encontrar facturas, NIT y comprobantes.
            </p>
          </article>
        </div>
      </div>

      {/* TARIFAS */}

      <div className="digital-section">
        <div className="section-heading">
          <span className="eyebrow">NUESTRAS TARIFAS</span>
          <h2>Precios de digitalización</h2>
          <p>
            El precio se calcula según el número real
            de imágenes escaneadas.
          </p>
        </div>

        <div className="digital-price">
          <span>Valor por imagen</span>
          <strong>{formatoCOP(PRECIO_IMAGEN)}</strong>
        </div>

        <div className="digital-table-container">
          <table className="digital-table">
            <thead>
              <tr>
                <th>Talla</th>
                <th>Imágenes</th>
                <th>Valor estimado</th>
              </tr>
            </thead>

            <tbody>
              {tarifas.map((tarifa) => (
                <tr key={tarifa.talla}>
                  <td>{tarifa.talla}</td>
                  <td>
                    {tarifa.minimo} - {tarifa.maximo}
                  </td>
                  <td>
                    {formatoCOP(tarifa.minimo * PRECIO_IMAGEN)}
                    {' - '}
                    {formatoCOP(tarifa.maximo * PRECIO_IMAGEN)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CALCULADORA */}

      <div className="digital-section digital-calculator">
        <div className="section-heading">
          <span className="eyebrow">COTIZACIÓN</span>
          <h2>Calcula tu inversión</h2>
          <p>
            Obtén un valor aproximado de digitalización
            según las características de tu archivo.
          </p>
        </div>

        <div className="calculator-card">
          <div className="calculator-fields">
            <label htmlFor="imagenes">
              Imágenes estimadas por tomo
            </label>

            <input
              id="imagenes"
              type="number"
              min="1"
              step="1"
              value={imagenes}
              onChange={(e) =>
                setImagenes(
                  Math.max(1, Math.floor(Number(e.target.value) || 1))
                )
              }
            />

            <label htmlFor="tomos">
              Cantidad de tomos
            </label>

            <input
              id="tomos"
              type="number"
              min="1"
              step="1"
              value={tomos}
              onChange={(e) =>
                setTomos(
                  Math.max(1, Math.floor(Number(e.target.value) || 1))
                )
              }
            />

            <label className="calculator-check">
              <input
                type="checkbox"
                checked={desempaste}
                onChange={(e) =>
                  setDesempaste(e.target.checked)
                }
              />
              Requiere desempaste (+15 %)
            </label>

            <label className="calculator-check">
              <input
                type="checkbox"
                checked={destruccion}
                onChange={(e) =>
                  setDestruccion(e.target.checked)
                }
              />
              Destrucción con acta (+10 %)
            </label>
          </div>

          <div className="calculator-result">
            <h3>Resumen de cotización</h3>

            <div className="calculator-line">
              <span>Digitalización</span>
              <strong>{formatoCOP(subtotal)}</strong>
            </div>

            {desempaste && (
              <div className="calculator-line">
                <span>Desempaste</span>
                <strong>
                  {formatoCOP(recargoDesempaste)}
                </strong>
              </div>
            )}

            {destruccion && (
              <div className="calculator-line">
                <span>Destrucción con acta</span>
                <strong>
                  {formatoCOP(recargoDestruccion)}
                </strong>
              </div>
            )}

            <div className="calculator-total">
              <span>Total estimado</span>
              <strong>{formatoCOP(total)}</strong>
            </div>

            <p>
              Valor informativo. La cotización definitiva
              depende del número real de imágenes escaneadas.
            </p>
          </div>
        </div>
      </div>

      {/* CONDICIONES */}

      <div className="digital-section digital-conditions">
        <div className="section-heading">
          <span className="eyebrow">INFORMACIÓN COMERCIAL</span>
          <h2>Condiciones del servicio</h2>
        </div>

        <div className="digital-conditions-grid">
          <article>
            <h3>Cobertura</h3>
            <p>Antioquia, Colombia.</p>
          </article>

          <article>
            <h3>Forma de pago</h3>
            <p>Un solo pago al finalizar el trabajo.</p>
          </article>

          <article>
            <h3>Entrega</h3>
            <p>USB o disco duro, según preferencia del cliente.</p>
          </article>
        </div>
      </div>
    </div>
  )
}

export default Digitalizacion
