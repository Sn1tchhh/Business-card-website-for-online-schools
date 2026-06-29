import { Layout  } from "antd"
import Slider from './Slider'
import instagram from '../assets/icon-instagram.png'
import vk from '../assets/icon-vk.png'
import steps from '../assets/steps-img.jpg'
import formbg from '../assets/lend.jpg'
import EnglishTest from './AppGetLevel'


const AppContent = () => {
 
 const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    
    <Layout.Content className="content">
      <header className="header" id="home"> 
        <div className="container">
          <div className="header-top">
          <nav className="menu">
        <ul className="menu-list">
          <li className='menu-item'>
             <a href="#services" className="menu-link" onClick={(e) => { e.preventDefault(); scrollTo('services'); }}>
                  УСЛУГИ
                </a>
          </li>
          <li className='menu-item'>
            <a href="#prepods" className="menu-link" onClick={(e) => { e.preventDefault(); scrollTo('prepods'); }}>
                  ПРЕПОДАВАТЕЛИ
                </a>
          </li>
          <li className='menu-item'>
            <a href="#process" className="menu-link" onClick={(e) => { e.preventDefault(); scrollTo('process'); }}>
                  ПРОЦЕСС
                </a>
          </li>
          <li className='menu-item'>
            <a href="#test" className='menu-link' 
            onClick={(e) => { e.preventDefault(); scrollTo('test'); }}>
              ТЕСТ</a>
          </li>
        </ul>
      </nav>
      <span className="logo">
        ЛИНГВИСТИКА
      </span>
      <div className='contacts'>
          <a href="https://vk.com/@vklipatskaya" target="_blank" rel="noopener noreferrer" className="telegram">
          <img src={vk} alt="" />
        </a>
        <a href="https://instagram.com/viktoriia_klipatskaia" target="_blank" rel="noopener noreferrer" className="instagram">
          <img src={instagram} alt="" />
        </a>
      </div>
      </div>
      <h1 className="header-title">
        Созданная учениками для учеников 
      </h1>
      <p className="header-text">
        Мы создаем интеллектуальные и вдохновляющие пространства, где языковые барьеры стираются, а глубокое понимание сочетается с легкостью восприятия.
      </p>
        </div>
      </header> 
      
      <section className="services section-box" id="services">
        <div className="container">
          <h2 className="services-title section-title">
            УСЛУГИ
          </h2>
          <ul className="services-list">

            <li className="services-item">
              <p className="services-item-title">Групповые занятия</p>
              <p className="services-item-text">Онлайн-занятие проводится в формате от 4 человек до 8 человек. Длительность : 90 минут.</p>  

            </li>
            <li className="services-item">
                <p className="services-item-title">Индивидуальные занятия </p>
                <p className="services-item-text">Онлайн-занятие проводится в формате 1 человек + преподаватель. Длительность : 60 минут.</p>

            </li>
            <li className="services-item">
                <p className="services-item-title">Подготовка к ЕГЭ</p>
                <p className="services-item-text">Онлайн-занятие проводится в формате от 4 человек до 8 человек . Длительность : 90 минут. Готовим к таким предметам , как : Английский язык, Русский язык, Литература. </p>

            </li>
            <li className="services-item">
                <p className="services-item-title">Подготовка к ОГЭ</p>
                <p className="services-item-text">Онлайн-занятие проводится в формате от 4 человек до 8 человек . Длительность : 60 минут. Готовим к таким предметам , как : Английский язык, Русский язык, Литература.</p>

            </li>
          </ul>
        </div>
      </section>
      <section className="projects section-box" id="prepods">
        <div className="container">
          <h2 className="projects-title section-title">
            НАШИ ПРЕПОДАВАТЕЛИ
          </h2>
          <Slider/>
        </div>
      </section>
      <section className="steps" id="process">
        <div className="container">
          <h2 className="steps-title section-title">
            От запроса до сдачи экзамена
          </h2>
          <ol className="steps-list">
            <li className="steps-item">
              <p className="steps-item-title">Мы получаем ваш запрос</p>
              <p className="steps-item-text">Позвоните нам, оставьте заявку или напишите через сайт. </p>
            </li>
            <li className="steps-item">
              <p className="steps-item-title">Давайте познакомимся</p>
              <p className="steps-item-text">На бесплатной вводной встрече мы обсудим ваши цели, желаемый вуз, текущие оценки и тревоги.</p>
            </li>
            <li className="steps-item">
              <p className="steps-item-title">Проводим диагностику знаний</p>
              <p className="steps-item-text">Даём входное тестирование в формате экзамена: проверяем уровень по кодификатору, выявляем пробелы и сильные стороны.</p>
            </li>
            <li className="steps-item">
              <p className="steps-item-title">Обсуждаем и согласовываем программу и бюджет</p>
              <p className="steps-item-text">Определяем график занятий, продолжительность курса, формат и итоговую стоимость.</p>
            </li>
            <li className="steps-item">
              <p className="steps-item-title">Выстраиваем персональную траекторию подготовки</p>
              <p className="steps-item-text">На этом этапе формируем структуру курса: тематический план, приоритетные блоки, распределение часов по заданиям.</p>
            </li>
            <li className="steps-item">
              <p className="steps-item-title">Разрабатываем стратегию подготовки</p>
              <p className="steps-item-text">На основе вашего уровня подбираем методику подачи материала. Учитываем актуальные изменения ФИПИ.</p>
            </li>
            <li className="steps-item">
              <p className="steps-item-title">Предоставляем полный учебный комплект</p>
              <p className="steps-item-text">Открываем доступ к онлайн-платформе: видеолекции, рабочие тетради, банк заданий, пробники с автопроверкой и карта прогресса.</p>
            </li>
            <li className="steps-item">
              <p className="steps-item-title">Ведём до самого экзамена</p>
              <p className="steps-item-text">Приступаем к регулярным занятиям. Отслеживаем динамику баллов, корректируем слабые места, и выходим на целевой результат.</p>
            </li>
          </ol>
        </div>
        <div className="steps-img">
          <img src={steps} alt="" />
        </div>
      </section>
      <section className="test" id="test">
        <div className="container">
          <EnglishTest />
        </div>
      </section>
      <section className="request">
        <div className="container">
          <div className="request-inner">
            <div className="request-inner-form">
              <h2 className="request-title section-title">
                Оставьте заявку, и мы возьмём подготовку на себя.
              </h2>
              <form action="" className="request-form">
              <input type="email" className="request-form-input" placeholder="Напишите свою почту"/>
              <button className="request-form-btn" type="submit">
                Отправить
              </button>
            </form>
            </div>
          </div>
        </div>
      </section>


    </Layout.Content>
  )
}

export default AppContent