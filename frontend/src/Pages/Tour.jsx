import { useEffect, useState } from "react";
import CommonSection from "../shared/CommonSection";
import "../styles/tour.css";
import TourCard from "../shared/TourCard";
import NewsLetter from "../shared/NewsLetter";
import { Col, Container, Form, Row, FormGroup } from "reactstrap";
import Aos from "aos";
import "aos/dist/aos.css";
import { axiosInstance } from "../config/axiosInstances";

const Tour = () => {

  const [pageCount, setPageCount] = useState(0);
  const [page, setPage] = useState(0);

  const [location, setLocation] = useState("");
  const [distance, setDistance] = useState(10000000);
  const [people, setPeople] = useState(0);

  const [loading, setLoading] = useState(false);
  const [tours, setTours] = useState([]);

  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: true,
    });
  }, []);

  // Fetch tours from backend
  const fetchTours = async () => {
    try {
      setLoading(true);

      const res = await axiosInstance.get("/tours");

      if (res.data.success) {
        setTours(res.data.data);

        const pages = Math.ceil(res.data.data.length / 4);
        setPageCount(pages);
      }

    } catch (error) {
      console.log(error);
      alert("Error fetching tours");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTours();
  }, []);

  // Search filters
  let searchTours = tours?.filter((ele) =>
    ele.city?.toLowerCase().includes(location.toLowerCase())
  );

  searchTours = searchTours.filter((ele) => ele.distance <= Number(distance));
  searchTours = searchTours.filter(
    (ele) => ele.maxGroupSize >= Number(people)
  );

  return (
    <>
      <CommonSection title={"All Tours"} />

      <section>
        <Container>
          <Row>
            <Col lg="12">
              <div className="search__bar">
                <Form className="d-flex align-items-center gap-4">

                  {/* Location */}
                  <FormGroup className="d-flex gap-3 form__group form__group-fast">
                    <span>
                      <i className="ri-map-pin-line"></i>
                    </span>

                    <div>
                      <h6>Location</h6>
                      <input
                        type="text"
                        placeholder="Where are you going?"
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </div>
                  </FormGroup>

                  {/* Distance */}
                  {location && (
                    <FormGroup className="d-flex gap-3 form__group form__group-fast">
                      <span>
                        <i className="ri-map-pin-time-line"></i>
                      </span>

                      <div>
                        <h6>Distance</h6>
                        <input
                          type="number"
                          placeholder="Distance (km)"
                          onChange={(e) => setDistance(Number(e.target.value))}
                        />
                      </div>
                    </FormGroup>
                  )}

                  {/* People */}
                  {location && (
                    <FormGroup className="d-flex gap-3 form__group form__group-last">
                      <span>
                        <i className="ri-group-line"></i>
                      </span>

                      <div>
                        <h6>Max People</h6>
                        <input
                          type="number"
                          placeholder="0"
                          onChange={(e) => setPeople(Number(e.target.value))}
                        />
                      </div>
                    </FormGroup>
                  )}
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>

            {loading && <h4 className="text-center">Loading Tours...</h4>}

            {!loading &&
              searchTours?.map((tour, index) => (
                <Col
                  lg="3"
                  className="mb-4"
                  key={tour._id}
                  data-aos="fade-down"
                  data-aos-delay={`${index * 50}`}
                >
                  <TourCard tour={tour} />
                </Col>
              ))}

            {/* Pagination */}
            <Col lg="12">
              <div className="pagination d-flex align-items-center justify-content-center mt-4 gap-3">
                {[...Array(pageCount).keys()].map((number) => (
                  <span
                    key={number}
                    onClick={() => setPage(number)}
                    className={page === number ? "active__page" : ""}
                  >
                    {number + 1}
                  </span>
                ))}
              </div>
            </Col>

          </Row>
        </Container>
      </section>

      <NewsLetter />
    </>
  );
};

export default Tour;