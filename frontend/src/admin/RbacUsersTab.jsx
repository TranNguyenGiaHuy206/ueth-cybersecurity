import { useEffect, useState } from 'react';
import {
  createAdminUser,
  deleteAdminUser,
  getAdminUsers,
  updateAdminUser,
} from '../services/adminService';

const roleMeta = {
  admin: {
    label: 'Super Admin',
    badge: 'bg-red-100 text-red-700',
    desc: 'Toàn quyền quản trị hệ thống, bố cục, phân quyền và cấu hình.',
  },
  editor: {
    label: 'Biên tập viên',
    badge: 'bg-blue-100 text-blue-700',
    desc: 'Quản lý Tài nguyên & Tin tức, Đối tác và Bố cục trang chủ.',
  },
  support: {
    label: 'CSKH / Tư vấn',
    badge: 'bg-emerald-100 text-emerald-700',
    desc: 'Tiếp nhận & trả lời Đơn tư vấn PoC và Tin nhắn liên hệ.',
  },
};

const permissionMatrix = [
  { key: 'overview', label: 'Tổng quan KPI' },
  { key: 'poc', label: 'Đơn tư vấn & PoC' },
  { key: 'contacts', label: 'Tin nhắn liên hệ & Trả lời mail' },
  { key: 'resources', label: 'Tài nguyên & Tin tức' },
  { key: 'partners', label: 'Khách hàng & Đối tác' },
  { key: 'layout', label: 'Bố cục trang chủ' },
  { key: 'rbac', label: 'Phân quyền & Tài khoản' },
  { key: 'settings', label: 'Cấu hình trang' },
];

const emptyForm = { name: '', email: '', password: '', role: 'editor' };

export default function RbacUsersTab({ currentUser, showToast, onRequestConfirm }) {
  const [users, setUsers] = useState([]);
  const [rolePermissions, setRolePermissions] = useState({});
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await getAdminUsers();
      setUsers(Array.isArray(res?.data) ? res.data : []);
      setRolePermissions(res?.roles || {});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError('');
    setSaving(true);
    try {
      const res = await createAdminUser(form);
      showToast(res.message || 'Đã tạo tài khoản phân quyền mới.');
      setForm(emptyForm);
      setShowForm(false);
      await loadUsers();
    } catch (err) {
      const firstErr = err.response?.data?.errors
        ? Object.values(err.response.data.errors)[0]?.[0]
        : null;
      setFormError(firstErr || err.response?.data?.message || 'Không thể tạo tài khoản.');
    } finally {
      setSaving(false);
    }
  };

  const handleRoleChange = async (user, nextRole) => {
    try {
      await updateAdminUser(user.id, { role: nextRole });
      showToast(`Đã đổi vai trò của ${user.name} sang ${roleMeta[nextRole]?.label || nextRole}.`);
      await loadUsers();
    } catch (err) {
      showToast(err.response?.data?.message || 'Không thể đổi vai trò.');
    }
  };

  const handleDelete = (user) => {
    onRequestConfirm({
      title: 'Xác nhận xóa tài khoản quản trị',
      message: 'Tài khoản này sẽ mất quyền truy cập /admin ngay lập tức.',
      itemLabel: `${user.name} (${user.email})`,
      onConfirm: async () => {
        await deleteAdminUser(user.id);
        showToast('Đã xóa tài khoản quản trị.');
        await loadUsers();
      },
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Phân quyền quản trị (RBAC)</h1>
          <p className="mt-1 text-sm text-uteh-muted">
            Cấp quyền chính xác cho từng vai trò: bảo vệ cả giao diện lẫn API backend (HTTP 403).
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowForm((p) => !p);
            setFormError('');
          }}
          className="rounded-xl bg-uteh-red px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#b8141a]"
        >
          {showForm ? 'Đóng form' : '+ Thêm tài khoản'}
        </button>
      </div>

      {/* Create form */}
      {showForm && (
        <form
          onSubmit={handleCreate}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-uteh-border bg-white p-5 sm:grid-cols-2"
        >
          <label className="flex flex-col gap-1.5 text-xs font-bold">
            Họ tên hiển thị *
            <input
              required
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal outline-none focus:border-uteh-red"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-bold">
            Email đăng nhập *
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal outline-none focus:border-uteh-red"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-bold">
            Mật khẩu (≥ 6 ký tự) *
            <div className="relative">
              <input
                required
                minLength={6}
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                className="h-10 w-full rounded-xl border border-uteh-border pl-3 pr-10 text-sm font-normal outline-none focus:border-uteh-red"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                title={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-uteh-muted transition hover:text-uteh-dark"
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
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
          <label className="flex flex-col gap-1.5 text-xs font-bold">
            Vai trò (Role) *
            <select
              value={form.role}
              onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-sm font-normal outline-none focus:border-uteh-red"
            >
              <option value="editor">Biên tập viên (Nội dung &amp; Bố cục)</option>
              <option value="support">CSKH / Tư vấn (PoC &amp; Liên hệ)</option>
              <option value="admin">Super Admin (Toàn quyền)</option>
            </select>
          </label>

          {formError && (
            <div className="sm:col-span-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-uteh-red">
              {formError}
            </div>
          )}

          <div className="sm:col-span-2 flex justify-end gap-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-uteh-dark px-5 py-2.5 text-xs font-bold text-white transition hover:bg-uteh-red disabled:opacity-60"
            >
              {saving ? 'Đang tạo...' : 'Tạo tài khoản'}
            </button>
          </div>
        </form>
      )}

      {/* Staff table */}
      <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
            <tr>
              <th className="px-4 py-3">Tài khoản</th>
              <th className="px-4 py-3">Vai trò hiện tại</th>
              <th className="px-4 py-3">Mô tả quyền</th>
              <th className="px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-uteh-border">
            {loading ? (
              <tr>
                <td colSpan="4" className="px-4 py-8 text-center text-uteh-muted">
                  Đang tải danh sách tài khoản...
                </td>
              </tr>
            ) : (
              users.map((u) => {
                const isSelf = u.id === currentUser?.id;
                const meta = roleMeta[u.role] || { label: u.role, badge: 'bg-zinc-100', desc: '' };
                return (
                  <tr key={u.id} className="hover:bg-zinc-50">
                    <td className="px-4 py-3">
                      <div className="font-bold">
                        {u.name}{' '}
                        {isSelf && (
                          <span className="ml-1 rounded-full bg-zinc-200 px-2 py-0.5 text-[10px] font-bold text-zinc-700">
                            Bạn
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-uteh-muted">{u.email}</div>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={u.role}
                        disabled={isSelf}
                        onChange={(e) => handleRoleChange(u, e.target.value)}
                        className="rounded-lg border border-uteh-border bg-white px-2.5 py-1.5 text-xs font-bold outline-none focus:border-uteh-red disabled:opacity-60"
                      >
                        <option value="admin">Super Admin</option>
                        <option value="editor">Biên tập viên</option>
                        <option value="support">CSKH / Tư vấn</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-xs text-uteh-muted">{meta.desc}</td>
                    <td className="px-4 py-3 text-right">
                      {!isSelf ? (
                        <button
                          type="button"
                          onClick={() => handleDelete(u)}
                          className="text-xs font-bold text-uteh-red hover:underline"
                        >
                          Xóa
                        </button>
                      ) : (
                        <span className="text-xs text-zinc-400">Đang dùng</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Permission Matrix */}
      <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
        <div className="border-b border-uteh-border px-5 py-3.5 text-sm font-extrabold">
          Ma trận phân quyền theo vai trò
        </div>
        <table className="w-full border-collapse text-left text-xs">
          <thead className="border-b border-uteh-border bg-uteh-lightGray uppercase text-uteh-muted">
            <tr>
              <th className="px-5 py-2.5">Phân hệ</th>
              <th className="px-4 py-2.5 text-center">Super Admin</th>
              <th className="px-4 py-2.5 text-center">Biên tập viên</th>
              <th className="px-4 py-2.5 text-center">CSKH / Tư vấn</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-uteh-border">
            {permissionMatrix.map((row) => (
              <tr key={row.key}>
                <td className="px-5 py-2.5 font-semibold text-uteh-dark">{row.label}</td>
                {['admin', 'editor', 'support'].map((r) => {
                  const allowed = (rolePermissions[r] || []).includes(row.key);
                  return (
                    <td key={r} className="px-4 py-2.5 text-center">
                      {allowed ? (
                        <span className="font-extrabold text-emerald-600">✓</span>
                      ) : (
                        <span className="text-zinc-300">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
