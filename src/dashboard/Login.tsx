import { useState } from "react";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Label from "../components/ui/Label";
import Logo from "../components/ui/Logo";

function Login({ onLogin, exit }: { onLogin: () => void; exit: () => void }) {
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);
  return (
    <main className="login-page">
      <button className="back-site" onClick={exit}>
        ← Back to website
      </button>
      <div className="login-brand">
        <Logo />
        <div>
          <Label>Staff portal</Label>
          <h1>Manage every property journey in one place.</h1>
          <p>
            A central workspace for enquiries, projects, referrals and portfolio
            content.
          </p>
        </div>
      </div>
      <form
        className="login-card"
        onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          if (!d.get("email") || !d.get("password")) setError(true);
          else onLogin();
        }}
      >
        <Label>Welcome back</Label>
        <h2>Sign in to Haus</h2>
        <p>Enter any email and password to access this demo.</p>
        <label>
          Email address
          <input
            className={error ? "error" : ""}
            name="email"
            defaultValue="demo@hausmakeover.sg"
          />
        </label>
        <label>
          Password
          <div className="password">
            <input
              className={error ? "error" : ""}
              name="password"
              type={show ? "text" : "password"}
              defaultValue="HausDemo123"
            />
            <button type="button" onClick={() => setShow(!show)}>
              <Icon name="eye" />
            </button>
          </div>
        </label>
        {error && (
          <div className="error-banner">
            Enter an email and password to continue.
          </div>
        )}
        <div className="login-options">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <button
            type="button"
            onClick={() => window.alert("Demo: password reset email sent.")}
          >
            Forgot password?
          </button>
        </div>
        <Button type="submit">
          Sign in <Icon name="arrow" />
        </Button>
        <div className="demo-box">
          <b>Demo access</b>
          <span>Credentials are pre-filled. No information is stored.</span>
        </div>
      </form>
    </main>
  );
}

export default Login;
