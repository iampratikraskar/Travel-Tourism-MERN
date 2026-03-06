import React, { useState } from "react";
import { Container, Row, Col, Form, FormGroup, Button } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import "../styles/login.css";

import loginImg from "../assets/images/login.png";
import userIcon from "../assets/images/user.png";

import { useAuth } from "../contexts/AuthContext";
import { axiosInstance } from "../config/axiosInstances";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const [loginType, setLoginType] = useState("user");
  const [loading, setLoading] = useState(false);

  /* ================= INPUT CHANGE ================= */

  const handleChange = (e) => {
    setCredentials((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  /* ================= LOGIN ================= */

  const handleClick = async (e) => {
    e.preventDefault();

    if (!credentials.email || !credentials.password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await axiosInstance.post(
        "/auth/login",
        credentials
      );

      console.log("Login response:", response.data);

      const userData = response.data.data;

      // Role from backend if available
      const role =
        userData.role ||
        (loginType === "admin" ? "admin" : "user");

      login(
        userData.username,
        userData.email,
        role,
        response.data.token
      );

      /* Redirect */

      if (role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }

    } catch (error) {
      console.log("Login error:", error);

      alert(
        error.response?.data?.message ||
        "Invalid email or password"
      );

      setCredentials((prev) => ({
        ...prev,
        password: "",
      }));

    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */

  return (
    <section className="login__section">
      <Container>
        <Row>
          <Col lg="8" className="m-auto">

            <div className="login__container d-flex justify-content-between">

              {/* IMAGE */}
              <div className="login__img">
                <img src={loginImg} alt="Login illustration" />
              </div>

              {/* FORM */}
              <div className="login__form">

                <div className="user">
                  <img src={userIcon} alt="User icon" />
                </div>

                <h2>
                  {loginType === "admin"
                    ? "Admin Login"
                    : "User Login"}
                </h2>

                {/* LOGIN TYPE SWITCH */}

                <div className="mb-3 d-flex gap-2">

                  <Button
                    type="button"
                    className={
                      loginType === "user"
                        ? "btn btn-primary btn-sm"
                        : "btn btn-outline-primary btn-sm"
                    }
                    onClick={() => setLoginType("user")}
                  >
                    User
                  </Button>

                  <Button
                    type="button"
                    className={
                      loginType === "admin"
                        ? "btn btn-danger btn-sm"
                        : "btn btn-outline-danger btn-sm"
                    }
                    onClick={() => setLoginType("admin")}
                  >
                    Admin
                  </Button>

                </div>

                {/* LOGIN FORM */}

                <Form onSubmit={handleClick}>

                  <FormGroup>
                    <input
                      type="email"
                      placeholder="Email"
                      required
                      id="email"
                      value={credentials.email}
                      onChange={handleChange}
                    />
                  </FormGroup>

                  <FormGroup>
                    <input
                      type="password"
                      placeholder="Password"
                      required
                      id="password"
                      value={credentials.password}
                      onChange={handleChange}
                    />
                  </FormGroup>

                  <Button
                    className="btn secondary__btn auth__btn"
                    type="submit"
                    disabled={loading}
                  >
                    {loading
                      ? "Logging in..."
                      : loginType === "admin"
                      ? "Login as Admin"
                      : "Login"}
                  </Button>

                </Form>

                {/* REGISTER LINK */}

                {loginType === "user" && (
                  <p className="mt-3">
                    Don’t have an account?{" "}
                    <Link to="/register">
                      Create one
                    </Link>
                  </p>
                )}

              </div>
            </div>

          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Login;