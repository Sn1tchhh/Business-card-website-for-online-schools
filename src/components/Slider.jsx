import React from 'react';
import MyCard4 from './Card4'
import MyCard3 from './Card3'
import MyCard2 from './Card2'
import MyCard1 from './Card1'
import { Autoplay, Navigation, Pagination} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import instagram from '../assets/icon-instagram.png';
import arrowRight from '../assets/icon-right.png';
import arrowLeft from '../assets/icon-left.png';
const Slider = () => {


  return (
    <>
    <style>{`
        .mySwiper .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: rgba(0, 0, 0,);
          opacity: 1;
          transition: all 0.3s ease;
        }

        .mySwiper .swiper-pagination-bullet-active {
          width: 28px;
          height: 12px;
          border-radius: 6px;
          background: #1890ff;
        }

        .mySwiper .swiper-pagination {
          bottom: -7px ;
        }

        .custom-prev,
        .custom-next {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 50px;
          height: 50px;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(4px);
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 10px;          
          transition: all 0.3s;
        }

        .custom-prev {
          left: 10px;             
        }

        .custom-next {
          right: 10px;            
        }

        .custom-prev:hover,
        .custom-next:hover {
          background: #1890ff;
        }

        .custom-prev img,
        .custom-next img {
          width: 40px;
          height: 40px;
        }
      `}</style>
    <div style = {{ position: 'relative'}}>
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={100}
      slidesPerView={3}
      autoplay={{ delay: 3000, disableOnInteraction: true }}
      loop={true}
      navigation={{
            prevEl: '.custom-prev',  
            nextEl: '.custom-next',  
          }}
      className="mySwiper"
      pagination={{ clickable: true }}
    >
      <SwiperSlide><MyCard1/></SwiperSlide>
      <SwiperSlide><MyCard2/></SwiperSlide>
      <SwiperSlide><MyCard3/></SwiperSlide>
      <SwiperSlide><MyCard4/></SwiperSlide>
    </Swiper>

        <button className="custom-prev">
          <img src={arrowLeft} alt="Назад" />
        </button>

        <button className="custom-next">
          <img src={arrowRight} alt="Вперед" />
        </button>  

    </div>
    </>
  )
}

export default Slider