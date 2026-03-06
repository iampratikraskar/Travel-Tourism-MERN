import React, { useEffect } from "react";
import "../styles/home.css";
import { Container, Row, Col } from "reactstrap";

import heroImg from "../assets/images/hero-img01.jpg";
import heroImg02 from "../assets/images/hero-img02.jpg";
import heroVideo from "../assets/images/hero-video.mp4";
import experinceImg from "../assets/images/experience.png";

import Aos from "aos";
import "aos/dist/aos.css";

import Subtitle from "../shared/Subtitle";
import SearchBar from "../shared/SearchBar";
import ServicesList from "../services/ServicesList";
import FeaturedToursList from "../components/featured-tours/FeaturedToursList";
import MasonaryImagesGallery from "../components/image-gallery/masonaryImagesGallery";
import Testimonials from "../components/Testimonial1/Testimonials";
import NewsLetter from "../shared/NewsLetter";

const Home = () => {

  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <>
      {/* ========= HERO SECTION ========= */}
      <section className="hero__section">
        <Container>
          <Row className="align-items-center">

            <Col lg="6">
              <div className="hero__content" data-aos="fade-right">

                <div className="hero__subtitle d-flex align-items-center gap-2">
                  <Subtitle subtitle={"Know Before You Go"} />
                </div>

                <h1>
                  Travelling opens the door to creating{" "}
                  <span className="highlight">beautiful memories</span>
                </h1>

                <p>
                  Discover amazing destinations, explore different cultures,
                  and create unforgettable experiences with our travel tours.
                </p>

              </div>
            </Col>

            {/* HERO IMAGES */}
            <Col lg="2">
              <div className="hero__img-box" data-aos="fade-down" data-aos-delay="200">
                <img src={heroImg} alt="Travel destination" />
              </div>
            </Col>

            <Col lg="2">
              <div className="hero__img-box mt-4" data-aos="fade-down" data-aos-delay="400">
                <video src={heroVideo} controls />
              </div>
            </Col>

            <Col lg="2">
              <div className="hero__img-box mt-5" data-aos="fade-down" data-aos-delay="600">
                <img src={heroImg02} alt="Adventure travel" />
              </div>
            </Col>

            {/* SEARCH BAR */}
            <Col lg="12">
              <SearchBar />
            </Col>

          </Row>
        </Container>
      </section>

      {/* ========= SERVICES ========= */}
      <section className="services__section">
        <Container>
          <Row>

            <Col lg="3" data-aos="fade-right">
              <h5 className="services__subtitle">What we offer</h5>
              <h2 className="services__title">Our Best Travel Services</h2>
            </Col>

            <ServicesList />

          </Row>
        </Container>
      </section>

      {/* ========= FEATURED TOURS ========= */}
      <section className="featured__tours">
        <Container>
          <Row>

            <Col lg="12" className="mb-5" data-aos="zoom-in">
              <Subtitle subtitle={"Explore"} />
              <h2 className="featured__tour-title">Our Featured Tours</h2>
            </Col>

            <FeaturedToursList />

          </Row>
        </Container>
      </section>

      {/* ========= EXPERIENCE ========= */}
      <section className="experience__section">
        <Container>
          <Row className="align-items-center">

            <Col lg="6">
              <div className="experience__content" data-aos="fade-right">

                <Subtitle subtitle={"Experience"} />

                <h2>
                  With Our Years of Experience <br /> We Will Serve You Better
                </h2>

                <p>
                  We provide the best travel services with years of experience,
                  helping thousands of travelers explore amazing destinations
                  around the world.
                </p>

              </div>

              <div
                className="counter__wrapper d-flex align-items-center gap-5"
                data-aos="fade-up"
                data-aos-delay="300"
              >

                <div className="counter__box">
                  <span>12k+</span>
                  <h6>Successful Trips</h6>
                </div>

                <div className="counter__box">
                  <span>2k+</span>
                  <h6>Regular Travelers</h6>
                </div>

                <div className="counter__box">
                  <span>12</span>
                  <h6>Years Experience</h6>
                </div>

              </div>
            </Col>

            <Col lg="6">
              <div
                className="experience__img"
                data-aos="zoom-in"
                data-aos-delay="400"
              >
                <img src={experinceImg} alt="Travel experience" />
              </div>
            </Col>

          </Row>
        </Container>
      </section>

      {/* ========= GALLERY ========= */}
      <section className="gallery__section">
        <Container>
          <Row>

            <Col lg="12" data-aos="fade-up">
              <Subtitle subtitle={"Gallery"} />
              <h2 className="gallery__title">
                Visit Our Customers Travel Gallery
              </h2>
            </Col>

            <Col lg="12">
              <MasonaryImagesGallery />
            </Col>

          </Row>
        </Container>
      </section>

      {/* ========= TESTIMONIAL ========= */}
      <section className="testimonial__section">
        <Container>
          <Row>

            <Col lg="12" data-aos="fade-up">
              <Subtitle subtitle={"Fans Love"} />
              <h2 className="testomonial__title">
                What Our Travelers Say
              </h2>
            </Col>

            <Col lg="12">
              <Testimonials />
            </Col>

          </Row>
        </Container>
      </section>

      <NewsLetter />
    </>
  );
};

export default Home;