import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/authState';
import { submitAuthRequest } from '../../services/authApi';

export default function MerchantLogin() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await submitAuthRequest('login', values);
      if (result.user.role !== 'merchant') throw new Error('This account does not have merchant access.');
      login(result.user, result.token);
      navigate('/merchant/dashboard', { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };
  const update = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.value }));

  return (
    <section className="merchant-login-page">
      <div className="merchant-login-brand"><Link to="/" className="brand-lockup"><span className="brand-mark">A</span><span>Aaranya<span className="brand-subtitle">THE OCCASION EDIT</span></span></Link><p className="eyebrow">Merchant workspace</p><h1>Your studio,<br /><em>beautifully</em> in order.</h1><p>One calm place to care for your collection and customers.</p></div>
      <form className="merchant-login-card" onSubmit={submit}><p className="eyebrow">Studio access</p><h2>Sign in</h2><label className="field"><span>Email address</span><input type="email" autoComplete="username" value={values.email} onChange={update('email')} required /></label><label className="field"><span>Password</span><input type="password" autoComplete="current-password" value={values.password} onChange={update('password')} required /></label>{error && <p className="form-error" role="alert">{error}</p>}<p className="auth-server-note">Merchant access uses your store API account.</p><p className="auth-server-note">Demo: demo.merchant@example.com / DemoMerchant123!</p><button className="button button-dark button-wide" disabled={submitting}>{submitting ? 'Signing in…' : 'Enter studio'}</button><Link className="back-link" to="/">← Return to the store</Link></form>
    </section>
  );
}
