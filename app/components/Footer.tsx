import Link from "next/link";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="brand-lockup">
        <Brand size={44} />
        <div>
          <span className="brand-lockup__name">ndlovu tech solutions</span>
          <p className="footer__note">Maputo, Moçambique · ndlovutechsolutions.com</p>
        </div>
      </div>

      <nav className="footer__links">
        <Link href="https://carronamao.ndlovutechsolutions.com" target="blank"> Saber mais sobre CarroNaMão</Link>
        <a href="mailto:contacto@ndlovutechsolutions.com">Contacto</a>
      </nav>
    </footer>
  );
}
