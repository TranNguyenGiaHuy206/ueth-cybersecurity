import { useState } from 'react';
import UtehLogo from '../components/common/UtehLogo';
import { adminLogin } from '../services/adminService';

export default function AdminLogin({ onSuccess, onBackHome }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await adminLogin(email, password);
      onSuccess(res.user);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Không thể đăng nhập. Kiểm tra lại email, mật khẩu hoặc kết nối Backend.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-uteh-dark px-4 py-10 text-white">
      <div className="w-full max-w-md rounded-2xl border border-[#2A2A2E] bg-uteh-darkCard p-8 shadow-2xl">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <UtehLogo dark />
          <div>
            <h1 className="text-xl font-extrabold">Cổng Quản trị Hệ thống</h1>
            <p className="mt-1 text-sm text-zinc-400">
              Đăng nhập để quản lý đơn PoC, tài nguyên và cấu hình UTEH
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-zinc-300">
            Email quản trị
            <input
              id="admin-email"
              name="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 rounded-xl border border-[#3F3F46] bg-uteh-dark px-3.5 text-sm text-white outline-none focus:border-uteh-red"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-zinc-300">
            Mật khẩu
            <div className="relative">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#3F3F46] bg-uteh-dark pl-3.5 pr-11 text-sm text-white outline-none focus:border-uteh-red"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 transition hover:text-white"
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </label>

          {error && (
            <div className="rounded-xl border border-red-500/40 bg-red-950/50 px-3.5 py-2.5 text-xs font-medium text-red-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-1 h-11 rounded-full bg-uteh-red text-sm font-bold text-white transition hover:bg-[#b8141a] disabled:opacity-60"
          >
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập Quản trị'}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-center border-t border-[#2A2A2E] pt-4 text-xs text-zinc-400">
          <button
            type="button"
            onClick={onBackHome}
            className="font-semibold text-uteh-redLight hover:underline"
          >
            ← Quay lại trang chủ
          </button>
        </div>
      </div>
    </div>
  );
}
