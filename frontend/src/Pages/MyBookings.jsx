import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, CardBody } from "reactstrap";
import { axiosInstance } from "../config/axiosInstances";

const MyBookings = () => {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {

    const fetchBookings = async () => {
      try {

        const res = await axiosInstance.get("/bookings/my-bookings");

        setBookings(res.data.data);

      } catch (error) {
        console.log("Booking fetch error:", error);
      }
    };

    fetchBookings();

  }, []);

  return (
    <section>
      <Container>

        <h2 className="mb-4">My Bookings</h2>

        <Row>

          {bookings.length === 0 ? (
            <h5>No bookings found</h5>
          ) : (
            bookings.map((booking) => (

              <Col lg="4" key={booking._id} className="mb-4">

                <Card>
                  <CardBody>

                    <h5>{booking.tourName}</h5>

                    <p>
                      <strong>Name:</strong> {booking.fullName}
                    </p>

                    <p>
                      <strong>Guests:</strong> {booking.guestSize}
                    </p>

                    <p>
                      <strong>Phone:</strong> {booking.phone}
                    </p>

                    <p>
                      <strong>Date:</strong>{" "}
                      {new Date(booking.bookAt).toLocaleDateString()}
                    </p>

                    <p>
                      <strong>Total Paid:</strong> ${booking.totalAmount}
                    </p>

                  </CardBody>
                </Card>

              </Col>

            ))
          )}

        </Row>

      </Container>
    </section>
  );
};

export default MyBookings;