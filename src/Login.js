import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {Navigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

    // Redirect to home (or /products) if already logged in
  if (sessionStorage.getItem("isLoggedIn") === "true") {
  //if (true) {
    return <Navigate to="/" replace />;
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setIsLoading(true);

    try {
      const baseUrl = process.env.REACT_APP_API_URL?.replace(/\/$/, "") || "";
      const response = await fetch(`${baseUrl}/userlogin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.email && data.email === formData.email) {
        sessionStorage.setItem("isLoggedIn", "true");
        navigate("/");
      } else {
        setErrorMsg(data.message || "Invalid email or password.");
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrorMsg("Unable to connect to the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="header">
        <div className="container">
          <nav className="nav" aria-label="Primary">
            <Link className="brand" to="/products">
              <span className="brand-badge" aria-hidden="true"></span>
              <span>Shop UI</span>
            </Link>
            <div className="nav-actions">
              <Link className="icon-btn" to="/products">
                Products
              </Link>
              <Link className="btn btn-primary" to="/reg">
                Create account
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="container auth-wrap">
          <section className="card auth" aria-label="Login form">
            <h1>Welcome back</h1>
            <p>Login to track orders, save cart, and checkout faster.</p>

            {errorMsg && (
              <div className="error-message" role="alert">
                {errorMsg}
              </div>
            )}

            <form className="form" onSubmit={handleFormSubmit}>
              <div className="form-row">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-row">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  //minLength={8}
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
                <div className="helper">Must be at least 8 characters.</div>
              </div>

              <div className="checkbox">
                <input id="remember" type="checkbox" />
                <label htmlFor="remember">Remember me on this device</label>
              </div>

              <button
                className="btn btn-primary"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Login"}
              </button>

              <div className="auth-footer">
                <Link className="btn-link" to="/forgot-password">
                  Forgot password?
                </Link>
                <span>
                  New here?{" "}
                  <Link className="btn-link" to="/reg">
                    Registration
                  </Link>
                </span>
              </div>
            </form>
          </section>

          <footer className="footer">
            <div className="row container">
              <span>© 2026 Shop UI. All rights reserved.</span>
              <span>Privacy • Terms • Support</span>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}

export default Login;
