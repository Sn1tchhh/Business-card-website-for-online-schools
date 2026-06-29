import { Layout } from "antd"
import EnglishTest from './AppGetLevel'
import instagram from '../assets/icon-instagram.png'
import telegram from '../assets/icon-telegram.png'
import gmail from '../assets/icon-gmail.png'

const footerStyle = {
  color: '#fff',
  backgroundColor: '#171717',
  color:'#f5f5f5',
  padding:'100px 0px',
};

const AppFooter = () => {

 const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Layout.Footer style={footerStyle}>
      <div className="container">
        <div className="footer-inner">
            <a href="#home" className="footer-logo" onClick={(e) => { e.preventDefault(); scrollTo('home'); }}>
            <h1>ЛИНГВИСТИКА</h1>
          </a>
          <ul className="footer-nav">
            <li className="footer-nav-item">
              <a href="#services" className="footer-nav-link" onClick={(e) => { e.preventDefault(); scrollTo('services'); }}>
                  УСЛУГИ
                </a>
            </li>
            <li className="footer-nav-item">
              <a href="#prepods" className="footer-nav-link" onClick={(e) => { e.preventDefault(); scrollTo('prepods'); }}>
                  ПРЕПОДАВАТЕЛИ
                </a>
            </li>
            <li className="footer-nav-item">
              <a href="#process" className="footer-nav-link" onClick={(e) => { e.preventDefault(); scrollTo('process'); }}>
                  ПРОЦЕСС
                </a>
            </li>
            <li className="footer-nav-item">
              <a href="#test" className="footer-nav-link" 
            onClick={(e) => { e.preventDefault(); scrollTo('test'); }}>
              ТЕСТ</a>
            </li>
          </ul>
          <ul className="footer-nav">
            <li className="footer-nav-item">
              <a href="#" className="footer-nav-link">ЦЕНЫ</a>
            </li>
            <li className="footer-nav-item">
              <a href="#" className="footer-nav-link">МАТЕРИАЛ </a>
            </li>
            <li className="footer-nav-item">
              <a href="#" className="footer-nav-link">ОТЗЫВЫ</a>
            </li>
            <li className="footer-nav-item">
              <a href="#" className="footer-nav-link">ЖАЛОБЫ</a>
            </li>
          </ul>

          <ul className="footer-social">
            <li className="footer-social-item">
              <a href="" className="footer-social-link">
                <img src={gmail} alt="почта" />
                <span>lingvistika@gmail.com</span>
              </a>
            </li>
            <li className="footer-social-item">
              <a href="" className="footer-social-link">
                <img src={instagram} alt="инста" />
                <span>lingvistika.school</span>
              </a>
            </li>
            <li className="footer-social-item">
              <a href="" className="footer-social-link">
                <img src={telegram} alt="телега" />
                <span>@lingvistika.school</span>
              </a>
            </li>
          </ul>
        </div>
        <p className="footer-copy">
          © 2025-2026 Rostov
        </p>
      </div>
    </Layout.Footer>
  )
}

export default AppFooter