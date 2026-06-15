import { useState } from "react";
import "../StudentAuth.css";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import loginpic from "../../public/images/loginpic.png";

function StudentAuth() {
  const [isLogin, setIsLogin] = useState(true);
   const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateSignup = () => {
    let newErrors = {};

    if (formData.username.trim().length < 4) {
      newErrors.username =
        "Username must be at least 4 characters";
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(formData.password)) {
      newErrors.password =
        "Password must contain uppercase, lowercase, number & special character";
    }

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const validateLogin = () => {
    let newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const valid = isLogin
      ? validateLogin()
      : validateSignup();

    if (!valid) return;

    if (isLogin) {
      console.log("Login Data", formData);

      // Login API call
    } else {
      console.log("Signup Data", formData);

      // Signup API call
    }
  };

  return (

    <>


    <div className="auth-page">
      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">

          <div className="col-lg-10">

           

            <div className="auth-card">

              <div className="row g-0">

                <div className="col-lg-6 auth-left">
                  
                  
                   
                  
                </div>

                <div className="col-lg-6 auth-right">

                  <div className="form-wrapper">

                    <h2>
                      {isLogin
                        ? "Student Login"
                        : "Student Registration"}
                    </h2>

                    <p className="text-muted">
                      {isLogin
                        ? "Access your dashboard"
                        : "Create your account"}
                    </p>

                    <form onSubmit={handleSubmit}>

                      <div className="mb-3">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Username"
                          name="username"
                          value={formData.username}
                          onChange={handleChange}
                        />
                        {errors.username && (
                          <small className="text-danger">
                            {errors.username}
                          </small>
                        )}
                      </div>

                      {!isLogin && (
                        <div className="mb-3">
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Email Address"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                          />
                          {errors.email && (
                            <small className="text-danger">
                              {errors.email}
                            </small>
                          )}
                        </div>
                      )}

                      <div className="mb-3 position-relative">
                        <input
                          type={
                            showPassword
                              ? "text"
                              : "password"
                          }
                          className="form-control"
                          placeholder="Password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                        />

                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() =>
                            setShowPassword(
                              !showPassword
                            )
                          }
                        >
                          {showPassword
                            ? "Hide"
                            : "Show"}
                        </button>

                        {errors.password && (
                          <small className="text-danger">
                            {errors.password}
                          </small>
                        )}
                      </div>

                      {!isLogin && (
                        <div className="mb-3">
                          <input
                            type="password"
                            className="form-control"
                            placeholder="Confirm Password"
                            name="confirmPassword"
                            value={
                              formData.confirmPassword
                            }
                            onChange={handleChange}
                          />

                          {errors.confirmPassword && (
                            <small className="text-danger">
                              {errors.confirmPassword}
                            </small>
                          )}
                        </div>
                      )}

                      <button
                        type="submit"
                        className="btn btn-primary w-100 auth-btn"
                      >
                        {isLogin
                          ? "Login"
                          : "Create Account"}
                      </button>
                    </form>

                   <div className="auth-footer mt-4">

  <button
    className="toggle-btn"
    onClick={() => setIsLogin(!isLogin)}
  >
    {isLogin
      ? "Create Account"
      : "Login Instead"}
  </button>

  <button
    type="button"
    className="back-home-btn"
    onClick={() => navigate("/")}
  >
    ← Home
  </button>

</div>

                  </div>

                
                
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </div>

    </>
  );
}

export default StudentAuth;