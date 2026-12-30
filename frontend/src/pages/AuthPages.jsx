import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Cloud, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { Spinner } from '../components/common/Spinner';

export function LoginPage() {
  return <AuthPage mode="login" />;
}
export function RegisterPage() {
  return <AuthPage mode="register" />;
}

function AuthPage({ mode }) {
  const registerMode = mode === 'register';
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (registerMode && form.name.trim().length < 2) next.name = 'Name must be at least 2 characters';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address';
    if (form.password.length < 8) next.password = 'Password must be at least 8 characters';
    if (registerMode && form.password !== form.confirmPassword) next.confirmPassword = 'Passwords do not match';
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      if (registerMode) await register({ name: form.name, email: form.email, password: form.password });
      else await login({ email: form.email, password: form.password });
      toast.success(registerMode ? 'Account created' : 'Welcome back');
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (error) {
      setErrors(error.fields || {});
      toast.error(error.message);
    } finally { setLoading(false); }
  };

  return <div className="auth-page"><Link className="auth-brand" to="/"><span className="brand-mark"><Cloud size={21} /></span>CloudDesk</Link><div className="auth-card"><h1>{registerMode ? 'Create your account' : 'Welcome back'}</h1><p>{registerMode ? 'Start tracking and resolving incidents.' : 'Sign in to your CloudDesk workspace.'}</p>
    <form onSubmit={submit} noValidate>
      {registerMode && <label>Full name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Alex Morgan" />{errors.name && <small className="field-error">{errors.name}</small>}</label>}
      <label>Email address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />{errors.email && <small className="field-error">{errors.email}</small>}</label>
      <label>Password<div className="password-input"><input type={show ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 8 characters" /><button type="button" onClick={() => setShow((value) => !value)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{errors.password && <small className="field-error">{errors.password}</small>}</label>
      {registerMode && <label>Confirm password<div className="password-input"><input type={show ? 'text' : 'password'} value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} placeholder="Repeat your password" /><button type="button" onClick={() => setShow((value) => !value)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{errors.confirmPassword && <small className="field-error">{errors.confirmPassword}</small>}</label>}
      <button className="button primary auth-submit" disabled={loading}>{loading ? <><Spinner size={17} /> Please wait</> : registerMode ? 'Create account' : 'Sign in'}</button>
    </form>
    <p className="auth-switch">{registerMode ? 'Already have an account?' : 'New to CloudDesk?' } <Link to={registerMode ? '/login' : '/register'}>{registerMode ? 'Sign in' : 'Create an account'}</Link></p>
  </div></div>;
}
