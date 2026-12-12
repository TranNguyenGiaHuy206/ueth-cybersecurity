import { useEffect, useState } from 'react';
import { loginCustomer, registerCustomer } from '../../services/authService';

const emptyForm = {
  name: '',
  organization: '',
  email: '',
  password: '',
  password_confirmation: '',
};

function EyeIcon({ visible }) {
  if (visible) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function CustomerAuthModal({ isOpen, onClose, onAuthenticated, lang }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isEn = lang === 'en';

  useEffect(() => {
    if (!isOpen) {
      setForm(emptyForm);
      setErrors({});
      setGeneralError('');
      setShowPassword(false);
      setShowConfirmPassword(false);
      setMode('login');
      return;
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGeneralError('');
    setSubmitting(true);

    try {
      if (mode === 'login') {
        const res = await loginCustomer(form.email, form.password);
        setForm(emptyForm);
        onAuthenticated(res.user);
        onClose();
      } else {
        const res = await registerCustomer({
          name: form.name,
          organization: form.organization,
          email: form.email,
          password: form.password,
          password_confirmation: form.password_confirmation,
        });
        setForm(emptyForm);
        onAuthenticated(res.user);
        onClose();
      }
    } catch (err) {
      if (err.response?.status === 422 && err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        setGeneralError(
          err.response?.data?.message ||
            (isEn ? 'Authentication failed. Please try again.' : 'Đăng nhập / đăng ký thất bại. Vui lòng thử lại.')
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Customer Account' : 'Tài khoản Khách hàng'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border border-[#2A2A2E] bg-uteh-dark text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#2A2A2E] px-6 py-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setForm(emptyForm);
                setErrors({});
                setGeneralError('');
              }}
              className={`rounded-full px-4 py-1.5 text-sm font-bold transition ${
                mode === 'login' ? 'bg-uteh-red text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {isEn ? 'Sign In' : 'Đăng nhập'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setForm(emptyForm);
                setErrors({});
                setGeneralError('');
              }}
              className={`rounded-full px-4 py-1.5 text-sm font-bold transition ${
                mode === 'register' ? 'bg-uteh-red text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {isEn ? 'Register' : 'Đăng ký'}
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#3F3F46] px-3 py-1 text-xs font-semibold text-zinc-300 hover:bg-uteh-darkSurface"
          >
            {isEn ? 'Close' : 'Đóng'}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 p-6" noValidate>
          <p className="m-0 text-xs leading-relaxed text-zinc-400">
            {mode === 'login'
              ? isEn
                ? 'Sign in to track your PoC & consultation requests in real time.'
                : 'Đăng nhập để theo dõi tiến độ các yêu cầu tư vấn & PoC của đơn vị bạn.'
              : isEn
                ? 'Create a customer account to manage and track your PoC requests.'
                : 'Tạo tài khoản khách hàng để gửi nhanh và theo dõi trạng thái hồ sơ PoC.'}
          </p>

          {mode === 'register' && (
            <>
              <label className="flex flex-col gap-1 text-xs font-semibold text-zinc-300">
                {isEn ? 'Full name' : 'Họ và tên'}
                <input
                  id="auth-name"
                  name="name"
                  type="text"
                  autoComplete="off"
                  value={form.name}
                  onChange={handleChange}
                  className="h-10 rounded-xl border border-[#3F3F46] bg-uteh-darkCard px-3 text-sm text-white outline-none focus:border-uteh-red"
                />
                {errors.name && <span className="text-xs text-uteh-redLight">{errors.name[0]}</span>}
              </label>

              <label className="flex flex-col gap-1 text-xs font-semibold text-zinc-300">
                {isEn ? 'Organization' : 'Đơn vị công tác'}
                <input
                  id="auth-org"
                  name="organization"
                  type="text"
                  autoComplete="off"
                  value={form.organization}
                  onChange={handleChange}
                  className="h-10 rounded-xl border border-[#3F3F46] bg-uteh-darkCard px-3 text-sm text-white outline-none focus:border-uteh-red"
                />
                {errors.organization && (
                  <span className="text-xs text-uteh-redLight">{errors.organization[0]}</span>
                )}
              </label>
            </>
          )}

          <label className="flex flex-col gap-1 text-xs font-semibold text-zinc-300">
            {isEn ? 'Work email' : 'Email công tác'}
            <input
              id="auth-email"
              name="email"
              type="email"
              autoComplete={mode === 'login' ? 'email' : 'off'}
              value={form.email}
              onChange={handleChange}
              className="h-10 rounded-xl border border-[#3F3F46] bg-uteh-darkCard px-3 text-sm text-white outline-none focus:border-uteh-red"
            />
            {errors.email && <span className="text-xs text-uteh-redLight">{errors.email[0]}</span>}
          </label>

          <label className="flex flex-col gap-1 text-xs font-semibold text-zinc-300">
            {isEn ? 'Password' : 'Mật khẩu'}
            <div className="relative">
              <input
                id="auth-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={form.password}
                onChange={handleChange}
                className="h-10 w-full rounded-xl border border-[#3F3F46] bg-uteh-darkCard pl-3 pr-10 text-sm text-white outline-none focus:border-uteh-red"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword
                    ? isEn
                      ? 'Hide password'
                      : 'Ẩn mật khẩu'
                    : isEn
                      ? 'Show password'
                      : 'Hiện mật khẩu'
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 transition hover:text-white"
              >
                <EyeIcon visible={showPassword} />
              </button>
            </div>
            {errors.password && (
              <span className="text-xs text-uteh-redLight">{errors.password[0]}</span>
            )}
          </label>

          {mode === 'register' && (
            <label className="flex flex-col gap-1 text-xs font-semibold text-zinc-300">
              {isEn ? 'Confirm password' : 'Xác nhận mật khẩu'}
              <div className="relative">
                <input
                  id="auth-password-confirm"
                  name="password_confirmation"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={form.password_confirmation}
                  onChange={handleChange}
                  className="h-10 w-full rounded-xl border border-[#3F3F46] bg-uteh-darkCard pl-3 pr-10 text-sm text-white outline-none focus:border-uteh-red"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword
                      ? isEn
                        ? 'Hide confirm password'
                        : 'Ẩn xác nhận mật khẩu'
                      : isEn
                        ? 'Show confirm password'
                        : 'Hiện xác nhận mật khẩu'
                  }
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 transition hover:text-white"
                >
                  <EyeIcon visible={showConfirmPassword} />
                </button>
              </div>
            </label>
          )}

          {generalError && (
            <div className="rounded-xl border border-red-500/40 bg-red-950/50 px-3.5 py-2.5 text-xs font-medium text-red-200">
              {generalError}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 h-11 rounded-full bg-uteh-red text-sm font-bold text-white transition hover:bg-[#b8141a] disabled:opacity-60"
          >
            {submitting
              ? isEn
                ? 'Processing...'
                : 'Đang xử lý...'
              : mode === 'login'
                ? isEn
                  ? 'Sign In'
                  : 'Đăng nhập'
                : isEn
                  ? 'Create Account'
                  : 'Tạo tài khoản'}
          </button>
        </form>
      </div>
    </div>
  );
}
