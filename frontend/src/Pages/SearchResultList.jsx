import React from "react";
import CommonSection from "../shared/CommonSection";
import { Container, Row, Col } from "reactstrap";
import { useLocation } from "react-router-dom";

import TourCard from "../shared/TourCard";
import NewsLetter from "../shared/NewsLetter";

const SearchResultList = () => {

  const location = useLocation();

  const data = location.state || [];

  return (
    <>
      <CommonSection title={"Tour Search Result"} />

      <section>
        <Container>

          <Row>

            {data?.length === 0 ? (

              <Col lg="12" className="text-center py-5">
                <h4>No Tours Found</h4>
                <p className="text-muted">
                  Try searching with different destination or filters.
                </p>
              </Col>

            ) : (

              data.map((tour) => (
                <Col lg="3" md="6" sm="6" key={tour._id} className="mb-4">
                  <TourCard tour={tour} />
                </Col>
              ))

            )}

          </Row>

        </Container>
      </section>

      <NewsLetter />
    </>
  );
};

export default SearchResultList;