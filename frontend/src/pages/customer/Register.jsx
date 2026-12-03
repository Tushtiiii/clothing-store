import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/authState';
import { submitAuthRequest } from '../../services/authApi';

export default function Register() {
  const [values, setValues] = useState({ name: '', email: '', mobile: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await submitAuthRequest('register', values);
      login(result.user, result.token);
      navigate('/');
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
      <div className="auth-form-wrap"><p className="eyebrow">Your story starts here</p><h2>Create your account</h2><p>Save your details and keep your favourite pieces close.</p>
        <form className="auth-form" onSubmit={submit}>
          <label className="field"><span>Full name</span><input autoComplete="name" value={values.name} onChange={update('name')} required /></label>
          <label className="field"><span>Email address</span><input type="email" autoComplete="email" value={values.email} onChange={update('email')} required /></label>
          <label className="field"><span>Mobile number</span><input type="tel" autoComplete="tel" value={values.mobile} onChange={update('mobile')} required /></label>
          <label className="field"><span>Password</span><input type="password" autoComplete="new-password" minLength="8" value={values.password} onChange={update('password')} required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <p className="auth-server-note">Account creation requires the store API to be running.</p>
          <button className="button button-dark button-wide" disabled={submitting}>{submitting ? 'Creating your account…' : 'Create account'}</button>
        </form>
        <p className="auth-switch">Already part of the studio? <Link to="/login">Sign in</Link></p>
      </div>
    </section>
  );
}
