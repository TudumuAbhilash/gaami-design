import { HiArrowRight } from 'react-icons/hi';
import { FaInstagram, FaPinterestP } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './Footer.css';

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link className="footer-brand" to="/" aria-label="GAAMI DESIGN home"><span>GAAMI</span><small>DESIGN</small></Link>
            <p>Thoughtful interiors for a life beautifully lived.</p>
          </div>
          <div className="site-footer__links">
            <div><h2>Explore</h2>{navigation.map(({ label, to }) => <Link key={to} to={to}>{label}</Link>)}</div>
            <div><h2>Connect</h2><a href="mailto:hello@gaamidesign.com">hello@gaamidesign.com <HiArrowRight aria-hidden="true" /></a><a href="tel:+919000000000">+91 90000 00000</a><span>Bengaluru, India</span></div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>© {year} GAAMI DESIGN. All rights reserved.</p>
          <div className="site-footer__socials"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram aria-hidden="true" /></a><a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" aria-label="Pinterest"><FaPinterestP aria-hidden="true" /></a></div>
          <div className="site-footer__legal"><Link to="/">Privacy</Link><Link to="/">Terms</Link></div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
