import {useState} from 'react'
import { Card, Button, Modal  } from 'antd';
import instagram from '../assets/icon-instagram.png';
import lera from '../assets/lera-icon.jpg';
import sfedu from '../assets/sfedu-icon.jpg'


const { Meta } = Card;
function MyCard1(){

  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <Card
    cover={
      <img
        draggable={false}
        alt="example"
        src={lera}
        style={{
          width: '100%', 
          height:'550px',
        }}
      />
    }
  >
    <div className="card-container">
      <h1 className="card-title">
        Бессмертная Валерия
      </h1>
      <p className="card-text">Преподаватель русского языка </p>
      <Button type="primary" onClick={showModal} className='card-button'>
        Узнать подробнее
      </Button>
    </div>
    
      <Modal
        style={{
        }}
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <h1 className="modal-title">
            Бессмертная Валерия Александровна
          </h1>
        <div className='modal-container'>
          <div className="modal-text">
            <p>Сдала ЕГЭ по русскому языку на 93 балла</p>
            <p>Преподает для 5-9 классов</p>
            <p>Обучается на третьем курсе ИФЖиМК</p>
          </div>
          <img src={sfedu} alt="" className='modal-img'/>
        </div>
        
      </Modal>
  </Card>

  )
}

export default MyCard1