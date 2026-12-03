import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/authState';
import { submitAuthRequest } from '../../services/authApi';

export default function Login() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await submitAuthRequest('login', values);
      login(result.user, result.token);
      navigate(location.state?.from?.pathname || (result.user.role === 'merchant' ? '/merchant/dashboard' : '/my-orders'), { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };
  const update = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.value }));

  return (
    <section className="auth-page">
      <div className="auth-art"><p className="eyebrow">Aaranya studio</p><h1>Make room<br />for the <em>memorable.</em></h1><p>Pieces to feel like yourself in, wherever the day takes you.</p><span className="auth-art-mark">A</span></div>
      <div className="auth-form-wrap"><p className="eyebrow">Welcome back</p><h2>Sign in to your account</h2><p>Your favourite pieces are right where you left them.</p>
        <form className="auth-form" onSubmit={submit}>
          <label className="field"><span>Email address</span><input type="email" autoComplete="email" value={values.email} onChange={update('email')} required /></label>
          <label className="field"><span>Password</span><input type="password" autoComplete="current-password" value={values.password} onChange={update('password')} required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <p className="auth-server-note">Sign-in requires the store API to be running.</p>
          <p className="auth-server-note">Demo: demo.customer@example.com / DemoCustomer123!</p>
          <button className="button button-dark button-wide" disabled={submitting}>{submitting ? 'Signing in…' : 'Sign in'}</button>
        </form>
        <p className="auth-switch">New to Aaranya? <Link to="/register">Create an account</Link></p>
      </div>
    </section>
  );
}
