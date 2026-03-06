import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useEffect, useState } from "react";
import { axiosInstance } from "../config/axiosInstances";
import "../styles/adminDash.css";

import Aos from "aos";
import "aos/dist/aos.css";

import { format } from "date-fns";

/* ================= SIDEBAR ================= */

const AdminSidebar = ({ activeTab, setActiveTab }) => {
  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-dark bg-light"
      style={{ width: "260px", minHeight: "100vh" }}
      data-aos="fade-right"
    >
      <h4 className="text-center fw-bold">Admin Panel</h4>
      <hr />

      <button
        className={`nav-link text-dark w-100 text-start mt-2 ${
          activeTab === "tours" ? "active bg-warning text-dark" : ""
        }`}
        onClick={() => setActiveTab("tours")}
      >
        <i className="bi bi-airplane me-2"></i> Manage Tours
      </button>

      <button
        className={`nav-link text-dark w-100 text-start mt-2 ${
          activeTab === "users" ? "active bg-warning text-dark" : ""
        }`}
        onClick={() => setActiveTab("users")}
      >
        <i className="bi bi-people me-2"></i> Booking
      </button>
    </div>
  );
};

/* ================= TOURS MANAGEMENT ================= */

const ManageTours = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(false);

  const [inputs, setInputs] = useState({
    title: "",
    city: "",
    address: "",
    distance: "",
    price: "",
    maxGroupSize: "",
    desc: "",
  });

  const [tourPhoto, setTourPhoto] = useState(null);

  /* Fetch Tours */

  const fetchTours = async () => {
    try {
      const res = await axiosInstance.get("/tours");
      setTours(res.data.data);
    } catch {
      alert("Error fetching tours");
    }
  };

  useEffect(() => {
    fetchTours();
  }, []);

  /* Input Change */

  const handleChange = (e) => {
    setInputs((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  const handleFileChange = (e) => {
    setTourPhoto(e.target.files[0]);
  };

  /* Create Tour */

  const handleCreate = async (e) => {
    e.preventDefault();

    setLoading(true);

    const formData = new FormData();

    Object.keys(inputs).forEach((key) => {
      formData.append(key, inputs[key]);
    });

    if (tourPhoto) {
      formData.append("photo", tourPhoto);
    }

    try {
      await axiosInstance.post("/tours/create", formData);

      alert("Tour created successfully!");

      setInputs({
        title: "",
        city: "",
        address: "",
        distance: "",
        price: "",
        maxGroupSize: "",
        desc: "",
      });

      setTourPhoto(null);

      fetchTours();
    } catch {
      alert("Failed to create tour");
    } finally {
      setLoading(false);
    }
  };

  /* Delete Tour */

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this tour?")) return;

    try {
      await axiosInstance.delete(`/tours/delete/${id}`);

      alert("Tour deleted");

      fetchTours();
    } catch {
      alert("Failed to delete tour");
    }
  };

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Manage Tours</h2>

      {/* Add Tour Form */}

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-4">Add New Tour</h5>

          <form onSubmit={handleCreate}>
            <div className="row g-3">

              <div className="col-md-12">
                <label className="form-label">Tour Title</label>
                <input
                  type="text"
                  className="form-control"
                  id="title"
                  required
                  value={inputs.title}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">City</label>
                <input
                  type="text"
                  className="form-control"
                  id="city"
                  required
                  value={inputs.city}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control"
                  id="address"
                  required
                  value={inputs.address}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Price</label>
                <input
                  type="number"
                  className="form-control"
                  id="price"
                  required
                  value={inputs.price}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Distance</label>
                <input
                  type="number"
                  className="form-control"
                  id="distance"
                  required
                  value={inputs.distance}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Max People</label>
                <input
                  type="number"
                  className="form-control"
                  id="maxGroupSize"
                  required
                  value={inputs.maxGroupSize}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-12">
                <label className="form-label">Tour Photo</label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </div>

              <div className="col-md-12">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  id="desc"
                  required
                  value={inputs.desc}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="col-12">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-success mt-2"
                >
                  {loading ? "Creating..." : "Create Tour"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Tours Table */}

      <div className="card border-0 shadow">
        <div className="card-body p-0">

          <table className="table table-hover align-middle mb-0">

            <thead className="bg-light">
              <tr>
                <th>Title</th>
                <th>City</th>
                <th>Price</th>
                <th>Distance</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {tours.map((tour) => (
                <tr key={tour._id}>
                  <td className="fw-bold">{tour.title}</td>
                  <td>{tour.city}</td>
                  <td>${tour.price}</td>
                  <td>{tour.distance} km</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(tour._id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}

              {tours.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">
                    No tours available
                  </td>
                </tr>
              )}

            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
};

/* ================= BOOKING MANAGEMENT ================= */

const ManageUsers = () => {

  const [userBooking, setUserBooking] = useState([]);

  const fetchBooking = async () => {
    try {
      const res = await axiosInstance.get("/booking/all");
      setUserBooking(res.data.data);
    } catch {
      alert("Failed to fetch bookings");
    }
  };

  useEffect(() => {
    fetchBooking();
  }, []);

  return (
    <div className="container">
      <h2 className="mb-4">Booking Management</h2>

      <div className="card border-0 shadow">

        <div className="card-body p-0">

          <table className="table table-hover align-middle mb-0">

            <thead className="bg-light">
              <tr>
                <th>User</th>
                <th>Tour</th>
                <th>Guests</th>
                <th>Price</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>

              {userBooking.map((booking) => (
                <tr key={booking._id}>
                  <td className="fw-bold">{booking.userEmail}</td>
                  <td>{booking.tourName}</td>
                  <td>{booking.guestSize}</td>
                  <td>${booking.totalAmount}</td>
                  <td>
                    {booking.bookingAt
                      ? format(new Date(booking.bookingAt), "MMM dd yyyy")
                      : "N/A"}
                  </td>
                </tr>
              ))}

              {userBooking.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">
                    No bookings available
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
};

/* ================= MAIN DASHBOARD ================= */

const AdminDashboard = () => {

  const [activeTab, setActiveTab] = useState("tours");

  useEffect(() => {
    Aos.init({ duration: 900, once: true });
  }, []);

  return (
    <div className="d-flex admin-dashboard">

      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div
        className="flex-grow-1 p-4"
        style={{ height: "100vh", overflowY: "auto" }}
      >
        {activeTab === "tours" && <ManageTours />}
        {activeTab === "users" && <ManageUsers />}
      </div>

    </div>
  );
};

export default AdminDashboard;