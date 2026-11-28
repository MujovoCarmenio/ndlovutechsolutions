const STEPS = [
  ["react native + expo", "app móvel"],
  ["supabase", "dados e auth"],
  ["next.js on vercel", "gateway de API"],
  ["m-pesa", "pagamentos"],
];

export default function Hero() {
  return (
    <section className="hero-band" id="top">
      <div className="hero">
        <div className="hero__text">
          <p className="eyebrow">{"// Maputo, Moçambique"}</p>
          <h1>
            Infra-estrutura digital
            <br />
            que não <em>esquece</em>.
          </h1>
          <p className="hero__sub">
            Desenhamos e construímos aplicações móveis, APIs e integrações de
            pagamento pensadas para as condições reais do mercado moçambicano —
            da cobertura instável da EDM à rede M-Pesa.
          </p>
          <div className="hero__actions">
            <a href="#trabalho" className="btn btn--primary">
              Ver o nosso trabalho
            </a>
            <a href="#contacto" className="btn btn--ghost">
              Fale connosco →
            </a>
          </div>
        </div>

        <div className="terminal" aria-hidden="true">
          <div className="terminal__bar">
            <i />
            <i />
            <i />
            <span>nts — ~/ndlovu</span>
          </div>
          <div className="terminal__body">
            <div>
              <span className="t-acc">$</span>{" "}
              <span className="t-main">nts new carronamao</span>
            </div>
            {STEPS.map(([name, note]) => (
              <div className="terminal__row" key={name}>
                <span className="t-acc">[ok]</span>
                <span className="t-main">{name}</span>
                <span className="t-dim">{note}</span>
              </div>
            ))}
            <div>
              <span className="t-acc">$</span>{" "}
              <span className="t-main">nts deploy</span>
            </div>
            <div>
              <span className="t-acc">$</span>{" "}
              <span className="terminal__cursor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
