import Link from "next/link";

export default function FeaturedWork() {
  return (
    <section className="section work" id="trabalho">
      <p className="section__eyebrow">{"// trabalho em destaque"}</p>
      <div className="work__row">
        <div className="work__copy">
          <h2>CarroNaMão</h2>
          <p>
            Procuras um veículo para começar ou continuar a trabalhar 
            como motorista de aplicativo? Ou 
            tens um veículo disponível e queres 
            encontrar um motorista interessado? O CarroNaMão foi criado para aproximar essas duas partes de forma simples, prática e organizada.
          </p>
          <ul className="work__tags">
            <li>React Native</li>
            <li>Expo</li>
            <li>Supabase</li>
          </ul>
          <div className="work__links">
            <Link href="https://carronamao.ndlovutechsolutions.com" target="blank">Saber mais →</Link>
          </div>
        </div>

        <div className="work__mock" aria-hidden="true">
          <div className="phone">
            <div className="phone__brand">
              CarroNa<em>Mão</em>
            </div>
            <div className="phone__search" />
            <div className="phone__card">
              <div className="phone__thumb" />
              <div className="phone__lines">
                <span />
                <span />
              </div>
            </div>
            <div className="phone__card">
              <div className="phone__thumb" />
              <div className="phone__lines">
                <span />
                <span />
              </div>
            </div>
            <div className="phone__pill" />
          </div>
        </div>
      </div>
    </section>
  );
}
