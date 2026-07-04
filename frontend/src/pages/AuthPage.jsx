import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const HERO_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCHCeDpvk5Ke4_XSZw1dS0MIJG93tKTV4EXNLB-0hjrpQHtqUWNCm8gpCUwJIRX1YnWd80hZ2AqMtSZbyO1qT19LdRlCxhAzuhdA_9TAqs2eRaJdnbgLmRIdUUJUTbPa0OJEJ7EO9MblQG-WhMXbw5r9k-tl5hHPq0CbEnL-VsS0UvrjU9NRdRT4NRtKZzF4p_OTbCfAFDpExyMDJXe-0cq1EOY4ZxGElGsv48EIVraHQwLlemV2jnW";

function GoogleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.11.78.9-.04 2.01-.8 3.36-.73 1.58.07 2.85.66 3.69 1.86-3.2 1.93-2.67 6.11.51 7.42-.64 1.53-1.47 3.1-2.67 3.64zM12.03 7.25c-.08-2.69 2.25-4.99 4.85-5.25.33 2.93-2.82 5.5-4.85 5.25z" fill="currentColor" />
    </svg>
  );
}

export default function AuthPage() {
  const [mode, setMode] = useState("signin"); // "signin" | "signup"
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const switchMode = (next) => {
    setError("");
    setMode(next);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(loginForm.email, loginForm.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (signupForm.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setSubmitting(true);
    try {
      await signup(signupForm.firstName, signupForm.lastName, signupForm.email, signupForm.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      <header className="w-full fixed top-0 left-0 z-50 bg-background/80 backdrop-blur-md">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-6 flex justify-between items-center">
          <Link className="font-headline-lg text-headline-lg font-bold text-primary tracking-tight" to="/">
            Wrap an Wise
          </Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/">
            <span className="material-symbols-outlined">close</span>
          </Link>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center pt-24 pb-12 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm shadow-black/5 ring-1 ring-outline-variant/10">
          {/* Branding/Image Side */}
          <div className="hidden md:block relative bg-surface-container-low overflow-hidden">
            <div className="absolute inset-0 z-0">
              <div
                className="w-full h-full bg-cover bg-center opacity-90"
                style={{ backgroundImage: `url('${HERO_IMAGE_URL}')` }}
              />
            </div>
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            <div className="relative z-10 h-full p-12 flex flex-col justify-between text-white">
              <div>
                <span className="font-label-md uppercase tracking-widest text-primary-fixed-dim">
                  The Art of Giving
                </span>
                <h2 className="font-display-lg text-display-lg mt-4 leading-tight text-white drop-shadow-md">
                  Thoughtfully wrapped, <br />
                  artfully curated.
                </h2>
              </div>
              <div className="bg-background/80 backdrop-blur-md p-6 rounded-lg text-on-surface border border-white/20">
                <p className="font-body-md italic">
                  "Every gift tells a story. We help you write the perfect ending."
                </p>
              </div>
            </div>
          </div>

          {/* Forms Side */}
          <div className="p-8 md:p-16 flex flex-col justify-center">
            <div className="flex mb-12 bg-surface-container-low p-1 rounded-full w-fit mx-auto">
              <button
                type="button"
                onClick={() => switchMode("signin")}
                className={`px-8 py-2 rounded-full font-label-md transition-all ${
                  mode === "signin"
                    ? "bg-primary text-white shadow-md"
                    : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => switchMode("signup")}
                className={`px-8 py-2 rounded-full font-label-md transition-all ${
                  mode === "signup"
                    ? "bg-primary text-white shadow-md"
                    : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                Sign Up
              </button>
            </div>

            {mode === "signin" ? (
              <div className="space-y-6">
                <div className="text-center md:text-left">
                  <h1 className="font-headline-lg text-headline-lg text-primary">Welcome Back</h1>
                  <p className="text-on-surface-variant mt-2">
                    Please enter your details to access your account.
                  </p>
                </div>

                {error && (
                  <div className="p-3 bg-error-container text-on-error-container text-body-md rounded">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <button
                    type="button"
                    className="flex items-center justify-center gap-3 py-3 border border-outline-variant/30 rounded-lg font-label-md hover:bg-surface-container-low transition-colors"
                  >
                    <GoogleIcon /> Google
                  </button>
                  <button
                    type="button"
                    className="flex items-center justify-center gap-3 py-3 border border-outline-variant/30 rounded-lg font-label-md hover:bg-surface-container-low transition-colors"
                  >
                    <AppleIcon /> Apple
                  </button>
                </div>

                <div className="relative flex items-center py-4">
                  <div className="flex-grow border-t border-outline-variant/30" />
                  <span className="flex-shrink mx-4 text-on-surface-variant font-label-md text-xs uppercase tracking-widest">
                    or email
                  </span>
                  <div className="flex-grow border-t border-outline-variant/30" />
                </div>

                <form className="space-y-4" onSubmit={handleLoginSubmit}>
                  <div>
                    <label className="block font-label-md text-on-surface-variant mb-1 uppercase tracking-wider text-[11px]">
                      Email Address
                    </label>
                    <input
                      className="w-full px-4 py-3 bg-surface-container-low border-transparent rounded-lg font-body-md text-on-surface form-input-focus transition-soft"
                      placeholder="hello@example.com"
                      type="email"
                      required
                      value={loginForm.email}
                      onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <label className="block font-label-md text-on-surface-variant uppercase tracking-wider text-[11px]">
                        Password
                      </label>
                      <a className="font-label-md text-[11px] uppercase tracking-wider text-primary hover:underline" href="#">
                        Forgot Password?
                      </a>
                    </div>
                    <input
                      className="w-full px-4 py-3 bg-surface-container-low border-transparent rounded-lg font-body-md text-on-surface form-input-focus transition-soft"
                      placeholder="••••••••"
                      type="password"
                      required
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-primary text-white rounded-lg font-label-md shadow-lg shadow-primary/20 hover:bg-primary/90 transition-soft mt-2 transform active:scale-95 disabled:opacity-60"
                  >
                    {submitting ? "Signing In..." : "Sign In to Wrap an Wise"}
                  </button>
                </form>

                <p className="text-center font-body-md text-on-surface-variant">
                  New to Wrap an Wise?{" "}
                  <button
                    type="button"
                    className="text-primary font-semibold hover:underline"
                    onClick={() => switchMode("signup")}
                  >
                    Create an account
                  </button>
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center md:text-left">
                  <h1 className="font-headline-lg text-headline-lg text-primary">Join the Circle</h1>
                  <p className="text-on-surface-variant mt-2">
                    Start your premium gifting journey with us today.
                  </p>
                </div>

                {error && (
                  <div className="p-3 bg-error-container text-on-error-container text-body-md rounded">
                    {error}
                  </div>
                )}

                <form className="space-y-4" onSubmit={handleSignupSubmit}>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-label-md text-on-surface-variant mb-1 uppercase tracking-wider text-[11px]">
                        First Name
                      </label>
                      <input
                        className="w-full px-4 py-3 bg-surface-container-low border-transparent rounded-lg font-body-md text-on-surface form-input-focus transition-soft"
                        placeholder="John"
                        type="text"
                        required
                        value={signupForm.firstName}
                        onChange={(e) => setSignupForm({ ...signupForm, firstName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block font-label-md text-on-surface-variant mb-1 uppercase tracking-wider text-[11px]">
                        Last Name
                      </label>
                      <input
                        className="w-full px-4 py-3 bg-surface-container-low border-transparent rounded-lg font-body-md text-on-surface form-input-focus transition-soft"
                        placeholder="Doe"
                        type="text"
                        required
                        value={signupForm.lastName}
                        onChange={(e) => setSignupForm({ ...signupForm, lastName: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-label-md text-on-surface-variant mb-1 uppercase tracking-wider text-[11px]">
                      Email Address
                    </label>
                    <input
                      className="w-full px-4 py-3 bg-surface-container-low border-transparent rounded-lg font-body-md text-on-surface form-input-focus transition-soft"
                      placeholder="hello@example.com"
                      type="email"
                      required
                      value={signupForm.email}
                      onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block font-label-md text-on-surface-variant mb-1 uppercase tracking-wider text-[11px]">
                      Create Password
                    </label>
                    <input
                      className="w-full px-4 py-3 bg-surface-container-low border-transparent rounded-lg font-body-md text-on-surface form-input-focus transition-soft"
                      placeholder="Minimum 8 characters"
                      type="password"
                      required
                      minLength={8}
                      value={signupForm.password}
                      onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                    />
                  </div>
                  <div className="flex items-start gap-3 py-2">
                    <input
                      className="mt-1 rounded border-outline-variant text-primary focus:ring-primary h-4 w-4"
                      id="terms"
                      type="checkbox"
                      required
                    />
                    <label className="font-body-md text-sm text-on-surface-variant" htmlFor="terms">
                      I agree to the <a className="text-primary underline" href="#">Terms of Service</a> and{" "}
                      <a className="text-primary underline" href="#">Privacy Policy</a>.
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-primary text-white rounded-lg font-label-md shadow-lg shadow-primary/20 hover:bg-primary/90 transition-soft mt-2 transform active:scale-95 disabled:opacity-60"
                  >
                    {submitting ? "Creating Account..." : "Create Account"}
                  </button>
                </form>

                <div className="relative flex items-center py-4">
                  <div className="flex-grow border-t border-outline-variant/30" />
                  <span className="flex-shrink mx-4 text-on-surface-variant font-label-md text-xs uppercase tracking-widest">
                    or register with
                  </span>
                  <div className="flex-grow border-t border-outline-variant/30" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    className="flex items-center justify-center gap-3 py-3 border border-outline-variant/30 rounded-lg font-label-md hover:bg-surface-container-low transition-colors"
                  >
                    <GoogleIcon /> Google
                  </button>
                  <button
                    type="button"
                    className="flex items-center justify-center gap-3 py-3 border border-outline-variant/30 rounded-lg font-label-md hover:bg-surface-container-low transition-colors"
                  >
                    <AppleIcon /> Apple
                  </button>
                </div>

                <p className="text-center font-body-md text-on-surface-variant">
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="text-primary font-semibold hover:underline"
                    onClick={() => switchMode("signin")}
                  >
                    Sign in instead
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="w-full mt-auto">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body-md text-sm text-on-surface-variant">
            &copy; 2026 Wrap an Wise. Artfully curated, thoughtfully wrapped.
          </p>
          <div className="flex gap-6 font-label-md text-xs uppercase tracking-widest text-on-surface-variant">
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-primary transition-colors" href="#">Contact Concierge</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
