import React, { useState } from "react";
import "./booking.css";
import {
  Form,
  FormGroup,
  ListGroup,
  ListGroupItem,
  Button,
} from "reactstrap";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../../config/axiosInstances";

const Booking = ({ tour, avgRating }) => {
  const navigate = useNavigate();

  // Safe destructuring
  const { price = 0, reviews = [], title, _id } = tour || {};

  const [credentials, setCredentials] = useState({
    fullName: "",
    phone: "",
    guestSize: 1,
    bookAt: "",
  });

  const serviceFee = 10;

  const totalAmount =
    Number(price) * Number(credentials.guestSize) + Number(serviceFee);

  // Handle form change
  const handleChange = (e) => {
    setCredentials((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  // Create booking
  const handleClick = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      // Check login
      if (!token) {
        alert("Please login to book a tour");
        navigate("/login");
        return;
      }

      const response = await axiosInstance.post("/bookings", {
        tourId: _id,
        tourName: title,
        fullName: credentials.fullName,
        phone: credentials.phone,
        guestSize: credentials.guestSize,
        bookAt: credentials.bookAt,
        totalAmount: totalAmount,
      });

      console.log("Booking response:", response.data);

      navigate("/thank-you");
    } catch (error) {
      console.log("Booking error:", error);

      let errorMessage = "Booking failed!";

      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      alert(errorMessage);
    }
  };

  return (
    <div className="booking">
      {/* Top */}
      <div className="booking__top d-flex align-items-center justify-content-between">
        <h3>
          ${price} <span>/per person</span>
        </h3>

        <span className="tour__rating d-flex align-items-center">
          <i className="ri-star-fill"></i>
          {avgRating === 0 ? "Not rated" : avgRating} ({reviews.length})
        </span>
      </div>

      {/* Booking Form */}
      <div className="booking__form">
        <h5>Information</h5>

        <Form className="booking__info-form" onSubmit={handleClick}>
          <FormGroup>
            <input
              type="text"
              placeholder="Full Name"
              id="fullName"
              required
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <input
              type="number"
              placeholder="Phone"
              id="phone"
              required
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup className="d-flex gap-3">
            <input
              type="date"
              id="bookAt"
              required
              onChange={handleChange}
            />

            <input
              type="number"
              placeholder="Guest"
              id="guestSize"
              min="1"
              required
              onChange={handleChange}
            />
          </FormGroup>

          <Button className="btn primary__btn w-100 mt-3" type="submit">
            Book Now
          </Button>
        </Form>
      </div>

      {/* Booking Summary */}
      <div className="booking__bottom">
        <ListGroup>
          <ListGroupItem className="border-0 px-0">
            <h5 className="d-flex align-items-center">
              ${price}
              <i className="ri-close-line"></i>
              {credentials.guestSize} Person
            </h5>
            <span>${Number(price) * Number(credentials.guestSize)}</span>
          </ListGroupItem>

          <ListGroupItem className="border-0 px-0">
            <h5>Service Charge</h5>
            <span>${serviceFee}</span>
          </ListGroupItem>

          <ListGroupItem className="border-0 px-0 total">
            <h5>Total</h5>
            <span>${totalAmount}</span>
          </ListGroupItem>
        </ListGroup>
      </div>
    </div>
  );
};

export default Booking;