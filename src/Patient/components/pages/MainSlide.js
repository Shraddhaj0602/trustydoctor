// import React from 'react'

// import img1 from '../image/mainslideimage1.jpeg';
// import img2 from '../image/mainsliimage2.jpeg';
// import img3 from '../image/Homeopathy Treatment photo.webp';
// import img5 from '../image/Nutritius Photo Two_.jpeg';
// import img6 from '../image/Pyschologist Specialities Photo 1.png';
// import img4 from '../image/World Health Organisation Photos.webp';
// import { BsSearch } from 'react-icons/bs';
// import Carousel from 'react-bootstrap/Carousel';
// import ReactPlayer from 'react-player'
// import '../css/MainSlide.css';
// import { useEffect, useState } from 'react';

// import { Swiper, SwiperSlide } from 'swiper/react';
// import { withRouter } from 'react-router-dom';
// import 'swiper/css';
// import 'swiper/css/effect-coverflow';
// import 'swiper/css/pagination';
// import 'swiper/css/navigation';
// import { useHistory } from 'react-router-dom';

// import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';
// import SearchDoctor from '../SearchDoctor/SearchDoctor';

// const MainSlide = () => {
//     const history = useHistory();
//     const [isMobile, setIsMobile] = useState(window.innerWidth <= 767)
//     const [doctor, setDoctorName] = useState('')

//     useEffect(() => {
//         const handleResize = () => {
//             setIsMobile(window.innerWidth <= 767);
//         };

//         window.addEventListener('resize', handleResize);

//         return () => {
//             window.removeEventListener('resize', handleResize);
//         };
//     }, []);

//     const handleSearchClick = () => {
//         return <SearchDoctor search={doctor} />
//     }

//     const handleRegisterClick = () => {
//         history.push('/SDoctor');
//     }

//     const handleImageClick = (imageSrc) => {
//         window.open(imageSrc, '_blank');
//       };

//       // Handle video click in Swiper
//       const handleVideoClick = (videoUrl) => {
//         window.open(videoUrl, '_blank');
//       };

//     return (

//         <>
//             <div className="container-fluid body my-auto" style={{ height: '90vh' }} >

//                 <div className="row h-100" style={{ display: 'flex', justifyContent: 'space-around' }}>
//                     <div className='col-sm-8 col-md-4 col-lg-4 col-xl-4 main-body'  >

//                         <div className='mx-auto main-text'>
//                             <h1 className="heading" style={{ marginTop: '6vh', marginLeft: '2vh', marginRight: '2vh' }}>Find The Local Doctors Who Can Help</h1>
//                             <p style={{ marginTop: '4vh', marginBottom: '4vh' }}>
//                                 Discover top local doctors and healthcare providers in your area just a click away on TRUST YOU DOCTORS.
//                             </p>

//                             <div className='row'>
//                                 <div className='col-7 m-0 ' style={{ marginTop: '6vh', marginLeft: '3vh', paddingLeft: '1vw', paddingRight: '0', marginRight: '0' }}>
//                                     <div className="w-100 search-bar" >
//                                         <BsSearch className='icon' />
//                                         <input
//                                             type="text"
//                                             placeholder="Find Specialists Now..."
//                                             onChange={(e) => setDoctorName(e.target.value)}
//                                         />

//                                         <button className="btn btn-primary" type='submit' onClick={handleRegisterClick} >
//                                             Search
//                                         </button>

//                                     </div>
//                                 </div>
//                                 <div className='col-1 text-center'>OR</div>
//                                 <div className='col-4'>

//                                     <button className='btn btn-primary' onClick={handleRegisterClick}>Make An Appointement</button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                     <div className='col-sm-8 col-md-6 col-lg-8 col-xl-8 mt-3'>

//                         <div className='row'>
//                             <Carousel className='' controls={false} indicators={false} style={{ width: '95%' }}>

//                                 <Carousel.Item interval={2000}>

//                                     <div className='row'>
//                                         <div className='col-6'>
//                                             <img className="d-block w-100 "  onClick={() => handleImageClick(img1)}  style={{ height: '30vh', borderRadius: '25px' }} src={img1} alt="First slide" />
//                                         </div>
//                                         <div className='col-6'>
//                                             <img className="d-block w-100"  onClick={() => handleImageClick(img2)} style={{ height: '30vh', borderRadius: '25px' }} src={img2} alt="First slide" />
//                                         </div>
//                                     </div>
//                                 </Carousel.Item>
//                                 <Carousel.Item interval={2000}>

//                                     <div className='row'>
//                                         <div className='col-6'>
//                                             <img className="d-block w-100" style={{ height: '30vh', borderRadius: '25px' }} src={img3}  onClick={() => handleImageClick(img3)} alt="First slide" />
//                                         </div>
//                                         <div className='col-6'>
//                                             <img className="d-block w-100" style={{ height: '30vh', borderRadius: '25px' }} src={img4}  onClick={() => handleImageClick(img4)} alt="First slide" />
//                                         </div>
//                                     </div>
//                                 </Carousel.Item>
//                                 <Carousel.Item interval={2000}>

//                                     <div className='row'>
//                                         <div className='col-6'>
//                                             <img className="d-block w-100" style={{ height: '30vh', borderRadius: '25px' }} src={img5}  onClick={() => handleImageClick(img5)} alt="First slide" />
//                                         </div>
//                                         <div className='col-6'>
//                                             <img className="d-block w-100" style={{ height: '30vh', borderRadius: '25px' }} src={img6} onClick={() => handleImageClick(img6)} alt="First slide" />
//                                         </div>
//                                     </div>
//                                 </Carousel.Item>

//                             </Carousel>
//                         </div>
//                         <div className='row' >
//                             {!isMobile && (
//                                 <div className='col-xl-12 d-flex justify-content-center align-items-center' >
//                                     <Swiper
//                                         effect={'coverflow'}
//                                         grabCursor={true}
//                                         centeredSlides={true}
//                                         loop={true}
//                                         slidesPerView={3}
//                                         coverflowEffect={{
//                                             rotate: 0,
//                                             stretch: 0,
//                                             depth: 100,
//                                             modifier: 2.5,
//                                         }}
//                                         pagination={{ el: '.swiper-pagination', clickable: true }}
//                                         navigation={{
//                                             nextEl: '.swiper-button-next',
//                                             prevEl: '.swiper-button-prev',
//                                             clickable: true,
//                                         }}
//                                         modules={[EffectCoverflow, Pagination, Navigation]}
//                                         className="swiper_container"
//                                         style={{ marginRight: '5vh', marginTop: '3vh' }}
//                                     >
//                                         <SwiperSlide>
//                                             <ReactPlayer height="40vh" width="30vw" url='https://www.youtube.com/watch?v=T3a3DWaixis' />
//                                         </SwiperSlide>
//                                         <SwiperSlide>
//                                             <ReactPlayer height="40vh" width="30vw" url='https://www.youtube.com/watch?v=V680nMGpeEM' />
//                                         </SwiperSlide>
//                                         <SwiperSlide>
//                                             <ReactPlayer height="40vh" width="30vw" url='https://www.youtube.com/watch?v=U5ze_CxSTb8' />
//                                         </SwiperSlide>
//                                         <SwiperSlide>
//                                             <ReactPlayer height="40vh" width="30vw" url='https://www.youtube.com/watch?v=5I8YaLbmFeM' />
//                                         </SwiperSlide>
//                                         <SwiperSlide>
//                                             <ReactPlayer height="40vh" width="30vw" url='https://www.youtube.com/watch?v=FBdf5kSt8Jo' />
//                                         </SwiperSlide>

//                                         <div className="slider-controler">
//                                             <div className="swiper-button-prev slider-arrow">
//                                                 <ion-icon name="arrow-back-outline"></ion-icon>
//                                             </div>
//                                             <div className="swiper-button-next slider-arrow">
//                                                 <ion-icon name="arrow-forward-outline"></ion-icon>
//                                             </div>
//                                             <div className="swiper-pagination"></div>
//                                         </div>
//                                     </Swiper>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 </div>

//             </div>

//         </>
//     )
// }
// export default withRouter(MainSlide);

import { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";

import Carousel from "react-bootstrap/Carousel";
import { BsSearch } from "react-icons/bs";
import ReactPlayer from "react-player";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import img3 from "../image/Homeopathy Treatment photo.webp";
import img1 from "../image/mainslideimage1.jpeg";
import img2 from "../image/mainsliimage2.jpeg";
import img5 from "../image/Nutritius Photo Two_.jpeg";
import img6 from "../image/Pyschologist Specialities Photo 1.png";
import img4 from "../image/World Health Organisation Photos.webp";
import "./MainSlide.css";

const MainSlide = () => {
  const history = useHistory();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);
  const [doctor, setDoctorName] = useState("");

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSearchClick = () => {
    if (doctor.trim()) {
      history.push(`/search?query=${doctor}`);
    }
  };

  const handleAppointmentClick = () => {
    history.push("/SDoctor");
  };

  const handleImageClick = (imageSrc) => {
    window.open(imageSrc, "_blank");
  };

  return (
    <div className="container-fluid body my-auto main-container">
      <div className="row h-100 d-flex justify-content-around">
        <div className="col-sm-12 col-md-4 main-body">
          <div className="main-text">
            <h1 className="heading">Find The Local Doctors Who Can Help</h1>
            <p className="description">
              Discover top local doctors and healthcare providers in your area
              just a click away on TRUST YOU DOCTORS.
            </p>
            <div className="search-actions-container">
              <div className="search-bar">
               
                <div className="search-bar-custom">
                  <label htmlFor="doctorInput" className="form-label">
                    Search for a Doctor
                  </label>

                  <div className="input-icon-wrapper">
                    <BsSearch className="icon" />
                    <input
                      type="text"
                      id="doctorInput"
                      className="form-control"
                      placeholder="Find Specialists Now..."
                      value={doctor}
                      onChange={(e) => setDoctorName(e.target.value)}
                    />
                  </div>
                                    
                  <button
                    className="btn btn-primary search-btn"
                    onClick={handleSearchClick}
                  >
                    Search
                  </button>
                </div>
              </div>

              <div className="or-divider">OR</div>

              <div className="appointment-button">
                <button
                  className="btn btn-success"
                  onClick={handleAppointmentClick}
                >
                  Make An Appointment
                </button>
              </div>
            </div>
          </div>
        </div>



        <section className="media-showcase-section">
  <h3 className="section-title">Explore Our Experts & Highlights</h3>

  <div className="col-sm-12 col-md-10 mx-auto mt-3">
      <div className="col-sm-12 col-md-8 mt-3">
          <Carousel controls={false} indicators={false} interval={2500}>
            <Carousel.Item>
              <div className="row">
                <div className="col-6">
                  <img
                    src={img1}
                    alt="Slide 1"
                    className="carousel-image"
                    onClick={() => handleImageClick(img1)}
                  />
                </div>
                <div className="col-6">
                  <img
                    src={img2}
                    alt="Slide 2"
                    className="carousel-image"
                    onClick={() => handleImageClick(img2)}
                  />
                </div>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="row">
                <div className="col-6">
                  <img
                    src={img3}
                    alt="Slide 3"
                    className="carousel-image"
                    onClick={() => handleImageClick(img3)}
                  />
                </div>
                <div className="col-6">
                  <img
                    src={img4}
                    alt="Slide 4"
                    className="carousel-image"
                    onClick={() => handleImageClick(img4)}
                  />
                </div>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="row">
                <div className="col-6">
                  <img
                    src={img5}
                    alt="Slide 5"
                    className="carousel-image"
                    onClick={() => handleImageClick(img5)}
                  />
                </div>
                <div className="col-6">
                  <img
                    src={img6}
                    alt="Slide 6"
                    className="carousel-image"
                    onClick={() => handleImageClick(img6)}
                  />
                </div>
              </div>
            </Carousel.Item>
          </Carousel>

          {!isMobile && (
            <Swiper
              effect={"coverflow"}
              grabCursor={true}
              centeredSlides={true}
              loop={true}
              slidesPerView={3}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 100,
                modifier: 2.5,
              }}
              pagination={{ clickable: true }}
              navigation
              modules={[EffectCoverflow, Pagination, Navigation]}
              className="swiper_container mt-4"
            >
              <SwiperSlide>
                <ReactPlayer
                  height="40vh"
                  width="100%"
                  url="https://www.youtube.com/watch?v=T3a3DWaixis"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ReactPlayer
                  height="40vh"
                  width="100%"
                  url="https://www.youtube.com/watch?v=V680nMGpeEM"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ReactPlayer
                  height="40vh"
                  width="100%"
                  url="https://www.youtube.com/watch?v=U5ze_CxSTb8"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ReactPlayer
                  height="40vh"
                  width="100%"
                  url="https://www.youtube.com/watch?v=5I8YaLbmFeM"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ReactPlayer
                  height="40vh"
                  width="100%"
                  url="https://www.youtube.com/watch?v=FBdf5kSt8Jo"
                />
              </SwiperSlide>
            </Swiper>
          )}
        </div> 
  </div>
</section>

       {/* <div className="col-sm-12 col-md-8 mt-3">
          <Carousel controls={false} indicators={false} interval={2500}>
            <Carousel.Item>
              <div className="row">
                <div className="col-6">
                  <img
                    src={img1}
                    alt="Slide 1"
                    className="carousel-image"
                    onClick={() => handleImageClick(img1)}
                  />
                </div>
                <div className="col-6">
                  <img
                    src={img2}
                    alt="Slide 2"
                    className="carousel-image"
                    onClick={() => handleImageClick(img2)}
                  />
                </div>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="row">
                <div className="col-6">
                  <img
                    src={img3}
                    alt="Slide 3"
                    className="carousel-image"
                    onClick={() => handleImageClick(img3)}
                  />
                </div>
                <div className="col-6">
                  <img
                    src={img4}
                    alt="Slide 4"
                    className="carousel-image"
                    onClick={() => handleImageClick(img4)}
                  />
                </div>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="row">
                <div className="col-6">
                  <img
                    src={img5}
                    alt="Slide 5"
                    className="carousel-image"
                    onClick={() => handleImageClick(img5)}
                  />
                </div>
                <div className="col-6">
                  <img
                    src={img6}
                    alt="Slide 6"
                    className="carousel-image"
                    onClick={() => handleImageClick(img6)}
                  />
                </div>
              </div>
            </Carousel.Item>
          </Carousel>

          {!isMobile && (
            <Swiper
              effect={"coverflow"}
              grabCursor={true}
              centeredSlides={true}
              loop={true}
              slidesPerView={3}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 100,
                modifier: 2.5,
              }}
              pagination={{ clickable: true }}
              navigation
              modules={[EffectCoverflow, Pagination, Navigation]}
              className="swiper_container mt-4"
            >
              <SwiperSlide>
                <ReactPlayer
                  height="40vh"
                  width="100%"
                  url="https://www.youtube.com/watch?v=T3a3DWaixis"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ReactPlayer
                  height="40vh"
                  width="100%"
                  url="https://www.youtube.com/watch?v=V680nMGpeEM"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ReactPlayer
                  height="40vh"
                  width="100%"
                  url="https://www.youtube.com/watch?v=U5ze_CxSTb8"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ReactPlayer
                  height="40vh"
                  width="100%"
                  url="https://www.youtube.com/watch?v=5I8YaLbmFeM"
                />
              </SwiperSlide>
              <SwiperSlide>
                <ReactPlayer
                  height="40vh"
                  width="100%"
                  url="https://www.youtube.com/watch?v=FBdf5kSt8Jo"
                />
              </SwiperSlide>
            </Swiper>
          )}
        </div> 
      > */}
        </div> 
    </div>
  );
};

export default MainSlide;
