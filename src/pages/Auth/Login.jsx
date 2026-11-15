
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Eye, EyeOff, LogIn } from "lucide-react";

import useManagerContext from "../../context/useManagerContext";
import { getErrorMessage } from "../../utils/api";

const Login = () => {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    phone: "",
    password: "",
  });

  const { login } = useManagerContext();

  const navigate = useNavigate();

  // Manager Login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setBusy(true);

    try {
      const result = await login(form);

      console.log("Manager Login Result:", result);

      navigate(`/outlets/${result.manager.outlet?._id}`);
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-panel">

        {/* LOGIN HEADER */}

        <header className="auth-heading">
          <div className="auth-logo">VM</div>

          <h1 className="auth-title">
            Welcome Back
          </h1>

          <p className="auth-description">
            Sign in to manage your outlet.
          </p>
        </header>

        {/* LOGIN FORM */}

        <form
          className="form-container"
          onSubmit={handleSubmit}
        >
          <div className="form-fields">

            {/* PHONE */}

            <label className="form-field">
              Phone

              <input
                className="form-input"
                type="tel"
                placeholder="Enter phone"
                value={form.phone}
                required
                onChange={(e) =>
                  setForm({
                    ...form,
                    phone: e.target.value,
                  })
                }
              />
            </label>

            {/* PASSWORD */}

            <label className="form-field">
              Password

              <div className="password-field">
                <input
                  className="form-input"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      password: e.target.value,
                    })
                  }
                  required
                />

                <button
                  className="password-toggle"
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </label>

            {error && (
              <div className="message-error">{error}</div>
            )}

            {/* SUBMIT */}

            <button
              type="submit"
              className="primary-button full-width"
              disabled={busy}
            >
              <LogIn size={18} />

              {busy ? "Logging in..." : "Login"}
            </button>

          </div>
        </form>

      </div>
    </div>
  );
};

export default Login;
