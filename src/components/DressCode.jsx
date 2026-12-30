import { weddingConfig } from '../config/weddingConfig';
import { useReveal } from '../hooks/useReveal';
import './DressCode.css';

export function DressCode() {
  const { dressCode } = weddingConfig;
  const { ref, isVisible } = useReveal();

  return (
    <section id="dress-code" className="section section--surface dress-code">
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">Attire &amp; Palette</p>
          <h2 className="section-title">Dress Code</h2>
          <p className="dress-code__tier">{dressCode.title}</p>
          <p className="section-subtitle">{dressCode.summary}</p>
        </header>

        <div
          ref={ref}
          className={`dress-code__body reveal ${isVisible ? 'is-visible' : ''}`}
        >
          {/* Palette Swatches */}
          <div className="palette-card" aria-label="Suggested wedding color palette">
            <h3 className="palette-card__heading">Suggested Color Palette</h3>
            <p className="palette-card__hint">
              Inspired by olive groves, sun-warmed stone, and candlelight
            </p>

            <ul className="palette-list">
              {dressCode.palette.map((swatch) => (
                <li key={swatch.name} className="palette-swatch">
                  <span
                    className="palette-swatch__circle"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span className="palette-swatch__name">{swatch.name}</span>
                  <span className="palette-swatch__note">{swatch.note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Attire Guidance Cards */}
          <div className="attire-grid">
            {dressCode.guidelines.map((guide) => (
              <article key={guide.label} className="attire-card">
                <h3 className="attire-card__label">{guide.label}</h3>
                <p className="attire-card__detail">{guide.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
