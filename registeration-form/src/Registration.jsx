import React, { useState } from "react";

const UserIcon = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
  </svg>
);

const MailIcon = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const LockIcon = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="5" y="10" width="14" height="10" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </svg>
);

const PhoneIcon = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.08 5.18 2 2 0 0 1 5.05 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L9 10.73a16 16 0 0 0 4.27 4.27l1.27-1.22a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
  </svg>
);

function Registration() {
  const [formData, setFormData] = useState({
    name: "Gobinda Chandra Das",
    email: "gchandradask@kluniversity.in",
    password: "",
    confirmPassword: "",
    phone: "9668295898",
    gender: "Male",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Registration Data:", formData);
    alert("Registration successful!");
  };

  return (
    <div className="page">
      <div className="registration-card">

        {/* Header */}
        <div className="header">
          <div className="header-icon">
            <UserIcon size={32} />
          </div>
          <h1>Registration Form</h1>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="form-group">
            <label>Name</label>
            <div className="input-wrapper">
              <UserIcon size={23} />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <div className="input-wrapper">
              <MailIcon size={23} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <LockIcon size={23} />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label>Confirm Password</label>
            <div className="input-wrapper">
              <LockIcon size={23} />
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone Number</label>
            <div className="input-wrapper">
              <PhoneIcon size={23} />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Gender */}
          <div className="form-group">
            <label>Gender</label>
            <div className="input-wrapper select-wrapper">
              <UserIcon size={23} />

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>

              <span className="arrow">⌄</span>
            </div>
          </div>

          {/* Register Button */}
          <button type="submit" className="register-btn">
            <UserIcon size={24} />
            <span>Register</span>
          </button>
        </form>

        {/* Login */}
        <p className="login-text">
          Already have an account?{" "}
          <a href="#">Login</a>
        </p>

      </div>

      {/* Page Styles */}
      <style>{`
        * {
          box-sizing: border-box;
        }

        .page {
          min-height: 100vh;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px;
          background: linear-gradient(
            120deg,
            #814de8 0%,
            #6644df 45%,
            #157be9 100%
          );
          font-family: Arial, Helvetica, sans-serif;
        }

        .registration-card {
          width: 100%;
          max-width: 690px;
          background: white;
          border-radius: 16px;
          padding: 28px 38px 18px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
        }

        .header {
          display: flex;
          align-items: center;
          gap: 17px;
          margin-bottom: 28px;
        }

        .header-icon {
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: #5630d7;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .header h1 {
          margin: 0;
          color: #17233d;
          font-size: 39px;
          font-weight: 700;
        }

        .form-group {
          margin-bottom: 18px;
        }

        .form-group label {
          display: block;
          color: #17233d;
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .input-wrapper {
          height: 52px;
          width: 100%;
          border: 1px solid #d4d7dd;
          border-radius: 7px;
          display: flex;
          align-items: center;
          padding: 0 14px;
          color: #687080;
          background: #fff;
          transition: 0.2s;
        }

        .input-wrapper:focus-within {
          border-color: #6635df;
          box-shadow: 0 0 0 2px rgba(102, 53, 223, 0.1);
        }

        .input-wrapper input,
        .input-wrapper select {
          flex: 1;
          height: 100%;
          border: none;
          outline: none;
          padding: 0 14px;
          font-size: 17px;
          color: #222;
          background: transparent;
          font-family: inherit;
        }

        .input-wrapper select {
          appearance: none;
          cursor: pointer;
        }

        .select-wrapper {
          position: relative;
        }

        .arrow {
          font-size: 25px;
          color: #17233d;
          pointer-events: none;
          margin-right: 3px;
          margin-top: -7px;
        }

        .register-btn {
          width: 100%;
          height: 52px;
          margin-top: 3px;
          border: none;
          border-radius: 6px;
          background: linear-gradient(
            90deg,
            #6630d8,
            #5932dc
          );
          color: white;
          font-size: 19px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          transition: 0.2s;
        }

        .register-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 5px 15px rgba(89, 50, 220, 0.3);
        }

        .register-btn:active {
          transform: translateY(0);
        }

        .login-text {
          text-align: center;
          color: #626a78;
          font-size: 17px;
          margin: 12px 0 0;
        }

        .login-text a {
          color: #3529d4;
          text-decoration: none;
          font-weight: 600;
        }

        .login-text a:hover {
          text-decoration: underline;
        }

        @media (max-width: 600px) {
          .page {
            padding: 15px;
          }

          .registration-card {
            padding: 24px 20px 18px;
          }

          .header h1 {
            font-size: 29px;
          }

          .header-icon {
            width: 50px;
            height: 50px;
          }
        }
      `}</style>
    </div>
  );
}

export default Registration;