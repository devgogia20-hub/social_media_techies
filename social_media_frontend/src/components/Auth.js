
import React, { useState } from "react";
import "./Auth.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login button clicked!");
  };

  return (
    <main className="vybe-login">

      {/* LEFT SIDE */}
      <section className="vybe-login__hero">

        <div className="vybe-login__logo">
          <span className="vybe-login__logo-icon">V</span>
          <span>VYBE</span>
        </div>

        <div className="vybe-login__hero-content">
          <span className="vybe-login__tagline">
            YOUR SOCIAL SPACE
          </span>

          <h1>
            Your world.<br />
            Your people.
          </h1>

          <p>
            Connect, share and discover
            something new every day.
          </p>

          <button className="vybe-login__community">
            Join the community →
          </button>
        </div>

        <div className="vybe-login__users">
          <div className="vybe-login__avatars">
            <span>👨🏻</span>
            <span>👩🏻</span>
            <span>🧑🏻</span>
            <span>👩🏼</span>
          </div>
          <span>Join 10M+ users</span>
        </div>

      </section>

      {/* RIGHT SIDE */}
      <section className="vybe-login__form-section">

        <div className="vybe-login__form-container">

          <div className="vybe-login__mobile-logo">
            <span className="vybe-login__logo-icon">V</span>
            <span>VYBE</span>
          </div>

          <div className="vybe-login__heading">
            <h2>Welcome Back!</h2>
            <p>Sign in to continue your journey</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="vybe-login__field">
              <span>✉</span>
              <input
                type="email"
                placeholder="Email address"
                required
              />
            </div>

            <div className="vybe-login__field">
              <span>♙</span>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                required
              />
              <button
                type="button"
                className="vybe-login__toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <div className="vybe-login__options">

              <label>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>

              <a href="#forgot">Forgot password?</a>

            </div>

            <button
              type="submit"
              className="vybe-login__submit"
            >
              Sign In →
            </button>

          </form>

          <div className="vybe-login__divider">
            <span>OR CONTINUE WITH</span>
          </div>


          <div className="vybe-login__socials">

            {/* GOOGLE */}
            <button type="button" className="vybe-login__social-btn">
              <svg viewBox="0 0 48 48" className="social-icon">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.99 46.98 31.8 46.98 24.55z" />
                <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.8 23.8 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              <span>Google</span>
            </button>

            {/* FACEBOOK */}
            <button type="button" className="vybe-login__social-btn">
              <svg viewBox="0 0 24 24" className="social-icon facebook-icon">
                <path fill="#1877F2" d="M24 12a12 12 0 1 0-13.875 11.85v-8.38H7.08V12h3.045V9.35c0-3.005 1.792-4.665 4.53-4.665 1.31 0 2.68.235 2.68.235v2.94h-1.51c-1.49 0-1.955.925-1.955 1.875V12h3.33l-.532 3.47H13.87v8.38A12.003 12.003 0 0 0 24 12z" />
              </svg>
              <span>Facebook</span>
            </button>

          </div>


        </div>

      </section>

    </main>
  );
}

export default Login;
