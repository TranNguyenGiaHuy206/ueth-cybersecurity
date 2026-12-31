import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  createAdminRole,
  createAdminUser,
  deleteAdminRole,
  deleteAdminUser,
  getAdminRoles,
  getAdminUsers,
  updateAdminRole,
  updateAdminUser,
} from '../services/adminService';

const ACTION_LABELS = {
  view: 'Xem',
  create: 'Thêm',
  update: 'Sửa',
  delete: 'Xóa',
};

const emptyUserForm = { name: '', email: '', password: '', role: 'editor' };
const emptyRoleForm = { name: '', slug: '', description: '' };

export default function RbacUsersTab({ currentUser, showToast, onRequestConfirm }) {
  const [subTab, setSubTab] = useState('users'); // 'users' | 'roles'
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [modules, setModules] = useState([]);
  const [actions, setActions] = useState(['view', 'create', 'update', 'delete']);
  const [loading, setLoading] = useState(true);

  // User form
  const [showUserForm, setShowUserForm] = useState(false);
  const [userForm, setUserForm] = useState(emptyUserForm);
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const [savingUser, setSavingUser] = useState(false);

  // Role matrix state
  const [roleSearch, setRoleSearch] = useState('');
  const [selectedRoleId, setSelectedRoleId] = useState(null);
  const [draftMatrix, setDraftMatrix] = useState({});
  const [savingMatrix, setSavingMatrix] = useState(false);
  const [showRoleForm, setShowRoleForm] = useState(false);
  const [roleForm, setRoleForm] = useState(emptyRoleForm);
  const [roleError, setRoleError] = useState('');

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [uRes, rRes] = await Promise.all([getAdminUsers(), getAdminRoles()]);
      setUsers(Array.isArray(uRes?.data) ? uRes.data : []);
      const roleList = Array.isArray(rRes?.data) ? rRes.data : [];
      setRoles(roleList);
      setModules(Array.isArray(rRes?.modules) ? rRes.modules : []);
      setActions(Array.isArray(rRes?.actions) ? rRes.actions : ['view', 'create', 'update', 'delete']);
      setSelectedRoleId((prev) => {
        if (prev && roleList.some((r) => r.id === prev)) return prev;
        return roleList[0]?.id ?? null;
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const selectedRole = useMemo(
    () => roles.find((r) => r.id === selectedRoleId) || null,
    [roles, selectedRoleId]
  );

  useEffect(() => {
    if (!selectedRole) {
      setDraftMatrix({});
      return;
    }
    const copy = {};
    modules.forEach((m) => {
      copy[m.key] = {
        view: Boolean(selectedRole.permissions?.[m.key]?.view),
        create: Boolean(selectedRole.permissions?.[m.key]?.create),
        update: Boolean(selectedRole.permissions?.[m.key]?.update),
        delete: Boolean(selectedRole.permissions?.[m.key]?.delete),
      };
    });
    setDraftMatrix(copy);
  }, [selectedRole, modules]);

  const filteredRoles = useMemo(() => {
    const q = roleSearch.trim().toLowerCase();
    if (!q) return roles;
    return roles.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.slug.toLowerCase().includes(q) ||
        (r.description || '').toLowerCase().includes(q)
    );
  }, [roles, roleSearch]);

  const roleMapBySlug = useMemo(() => {
    const map = {};
    roles.forEach((r) => {
      map[r.slug] = r;
    });
    return map;
  }, [roles]);

  // --- User handlers ---
  const handleCreateUser = async (e) => {
    e.preventDefault();
    setFormError('');
    setSavingUser(true);
    try {
      const res = await createAdminUser(userForm);
      showToast(res.message || 'Đã tạo tài khoản phân quyền mới.');
      setUserForm(emptyUserForm);
      setShowUserForm(false);
      await loadAll();
    } catch (err) {
      const firstErr = err.response?.data?.errors
        ? Object.values(err.response.data.errors)[0]?.[0]
        : null;
      setFormError(firstErr || err.response?.data?.message || 'Không thể tạo tài khoản.');
    } finally {
      setSavingUser(false);
    }
  };

  const handleRoleChange = async (user, nextRole) => {
    try {
      await updateAdminUser(user.id, { role: nextRole });
      showToast(`Đã đổi vai trò của ${user.name} sang ${roleMapBySlug[nextRole]?.name || nextRole}.`);
      await loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Không thể đổi vai trò.');
    }
  };

  const handleDeleteUser = (user) => {
    onRequestConfirm({
      title: 'Xác nhận xóa tài khoản quản trị',
      message: 'Tài khoản này sẽ mất quyền truy cập /admin ngay lập tức.',
      itemLabel: `${user.name} (${user.email})`,
      onConfirm: async () => {
        await deleteAdminUser(user.id);
        showToast('Đã xóa tài khoản quản trị.');
        await loadAll();
      },
    });
  };

  // --- Role & matrix handlers ---
  const isProtectedAdmin = selectedRole?.slug === 'admin';

  const toggleCell = (modKey, actKey) => {
    if (isProtectedAdmin) return;
    setDraftMatrix((prev) => ({
      ...prev,
      [modKey]: {
        ...(prev[modKey] || {}),
        [actKey]: !prev[modKey]?.[actKey],
      },
    }));
  };

  const setAllCells = (val) => {
    if (isProtectedAdmin) return;
    const next = {};
    modules.forEach((m) => {
      next[m.key] = {};
      actions.forEach((a) => {
        next[m.key][a] = val;
      });
    });
    setDraftMatrix(next);
  };

  const toggleColumn = (actKey) => {
    if (isProtectedAdmin) return;
    const allChecked = modules.every((m) => Boolean(draftMatrix[m.key]?.[actKey]));
    setDraftMatrix((prev) => {
      const next = { ...prev };
      modules.forEach((m) => {
        next[m.key] = { ...(next[m.key] || {}), [actKey]: !allChecked };
      });
      return next;
    });
  };

  const toggleRow = (modKey) => {
    if (isProtectedAdmin) return;
    const allChecked = actions.every((a) => Boolean(draftMatrix[modKey]?.[a]));
    setDraftMatrix((prev) => ({
      ...prev,
      [modKey]: actions.reduce((acc, a) => ({ ...acc, [a]: !allChecked }), {}),
    }));
  };

  const handleSaveMatrix = async () => {
    if (!selectedRole || isProtectedAdmin) return;
    setSavingMatrix(true);
    try {
      const res = await updateAdminRole(selectedRole.id, { permissions: draftMatrix });
      showToast(res.message || 'Đã lưu phân quyền vai trò.');
      await loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Lưu phân quyền thất bại.');
    } finally {
      setSavingMatrix(false);
    }
  };

  const handleCreateRole = async (e) => {
    e.preventDefault();
    setRoleError('');
    try {
      const res = await createAdminRole(roleForm);
      showToast(res.message || 'Đã tạo vai trò mới.');
      setRoleForm(emptyRoleForm);
      setShowRoleForm(false);
      await loadAll();
      if (res?.data?.id) setSelectedRoleId(res.data.id);
    } catch (err) {
      const firstErr = err.response?.data?.errors
        ? Object.values(err.response.data.errors)[0]?.[0]
        : null;
      setRoleError(firstErr || err.response?.data?.message || 'Không thể tạo vai trò.');
    }
  };

  const handleDeleteRole = (role) => {
    onRequestConfirm({
      title: 'Xác nhận xóa vai trò',
      message: 'Vai trò tùy chỉnh này sẽ bị xóa vĩnh viễn khỏi hệ thống.',
      itemLabel: `${role.name} (${role.slug})`,
      onConfirm: async () => {
        await deleteAdminRole(role.id);
        showToast('Đã xóa vai trò.');
        await loadAll();
      },
    });
  };

  const checkedCount = useMemo(() => {
    let total = 0;
    modules.forEach((m) => {
      actions.forEach((a) => {
        if (draftMatrix[m.key]?.[a]) total += 1;
      });
    });
    return total;
  }, [draftMatrix, modules, actions]);

  return (
    <div className="flex flex-col gap-6">
      {/* Header + sub-tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Vai trò &amp; Phân quyền (RBAC)</h1>
          <p className="mt-1 text-sm text-uteh-muted">
            Quản lý tài khoản nhân viên và ma trận quyền Xem / Thêm / Sửa / Xóa chi tiết trên {modules.length || 15} phân hệ.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-uteh-border bg-white p-1">
          <button
            type="button"
            onClick={() => setSubTab('users')}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
              subTab === 'users'
                ? 'bg-uteh-red text-white'
                : 'text-uteh-muted hover:text-uteh-dark'
            }`}
          >
            Tài khoản nhân viên ({users.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('roles')}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
              subTab === 'roles'
                ? 'bg-uteh-red text-white'
                : 'text-uteh-muted hover:text-uteh-dark'
            }`}
          >
            Vai trò &amp; Phân quyền ({roles.length})
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: STAFF USERS */}
      {subTab === 'users' && (
        <div className="flex flex-col gap-5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setShowUserForm((p) => !p);
                setFormError('');
              }}
              className="rounded-xl bg-uteh-red px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#b8141a]"
            >
              {showUserForm ? 'Đóng form' : '+ Thêm tài khoản'}
            </button>
          </div>

          {showUserForm && (
            <form
              onSubmit={handleCreateUser}
              className="grid grid-cols-1 gap-4 rounded-2xl border border-uteh-border bg-white p-5 sm:grid-cols-2"
            >
              <label className="flex flex-col gap-1.5 text-xs font-bold">
                Họ tên hiển thị *
                <input
                  required
                  type="text"
                  value={userForm.name}
                  onChange={(e) => setUserForm((p) => ({ ...p, name: e.target.value }))}
                  className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal outline-none focus:border-uteh-red"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-xs font-bold">
                Email đăng nhập *
                <input
                  required
                  type="email"
                  value={userForm.email}
                  onChange={(e) => setUserForm((p) => ({ ...p, email: e.target.value }))}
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
                    value={userForm.password}
                    onChange={(e) => setUserForm((p) => ({ ...p, password: e.target.value }))}
                    className="h-10 w-full rounded-xl border border-uteh-border pl-3 pr-10 text-sm font-normal outline-none focus:border-uteh-red"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-uteh-muted hover:text-uteh-dark"
                  >
                    {showPassword ? 'Ẩn' : 'Hiện'}
                  </button>
                </div>
              </label>
              <label className="flex flex-col gap-1.5 text-xs font-bold">
                Vai trò (Role) *
                <select
                  value={userForm.role}
                  onChange={(e) => setUserForm((p) => ({ ...p, role: e.target.value }))}
                  className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-sm font-normal outline-none focus:border-uteh-red"
                >
                  {roles.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </label>

              {formError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-uteh-red sm:col-span-2">
                  {formError}
                </div>
              )}

              <div className="flex justify-end gap-2 sm:col-span-2">
                <button
                  type="submit"
                  disabled={savingUser}
                  className="rounded-xl bg-uteh-dark px-5 py-2.5 text-xs font-bold text-white transition hover:bg-uteh-red disabled:opacity-60"
                >
                  {savingUser ? 'Đang tạo...' : 'Tạo tài khoản'}
                </button>
              </div>
            </form>
          )}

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
                    const roleInfo = roleMapBySlug[u.role];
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
                            {roles.map((r) => (
                              <option key={r.slug} value={r.slug}>
                                {r.name}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3 text-xs text-uteh-muted">
                          {roleInfo?.description || `${u.permissions?.length || 0} phân hệ được phép xem`}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {!isSelf ? (
                            <button
                              type="button"
                              onClick={() => handleDeleteUser(u)}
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
        </div>
      )}

      {/* SUB-TAB 2: ROLES & CRUD MATRIX */}
      {subTab === 'roles' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: searchable role list */}
          <div className="flex flex-col gap-3 rounded-2xl border border-uteh-border bg-white p-4 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <strong className="text-sm font-extrabold">Danh sách vai trò</strong>
              <button
                type="button"
                onClick={() => {
                  setShowRoleForm((p) => !p);
                  setRoleError('');
                }}
                className="rounded-lg bg-uteh-red px-2.5 py-1 text-xs font-bold text-white"
              >
                {showRoleForm ? 'Đóng' : '+ Tạo vai trò'}
              </button>
            </div>

            {showRoleForm && (
              <form
                onSubmit={handleCreateRole}
                className="flex flex-col gap-2 rounded-xl border border-uteh-border bg-uteh-lightGray/50 p-3"
              >
                <input
                  required
                  type="text"
                  placeholder="Tên vai trò (VD: Kiểm duyệt viên)"
                  value={roleForm.name}
                  onChange={(e) => setRoleForm((p) => ({ ...p, name: e.target.value }))}
                  className="h-9 rounded-lg border border-uteh-border bg-white px-2.5 text-xs"
                />
                <input
                  type="text"
                  placeholder="Mô tả ngắn..."
                  value={roleForm.description}
                  onChange={(e) => setRoleForm((p) => ({ ...p, description: e.target.value }))}
                  className="h-9 rounded-lg border border-uteh-border bg-white px-2.5 text-xs"
                />
                {roleError && <div className="text-[11px] font-semibold text-uteh-red">{roleError}</div>}
                <button
                  type="submit"
                  className="rounded-lg bg-uteh-dark py-1.5 text-xs font-bold text-white hover:bg-uteh-red"
                >
                  Lưu vai trò mới
                </button>
              </form>
            )}

            <input
              type="search"
              placeholder="Tìm vai trò..."
              value={roleSearch}
              onChange={(e) => setRoleSearch(e.target.value)}
              className="h-9 rounded-lg border border-uteh-border px-3 text-xs outline-none focus:border-uteh-red"
            />

            <div className="flex flex-col gap-1.5">
              {filteredRoles.map((r) => {
                const active = r.id === selectedRoleId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRoleId(r.id)}
                    className={`flex flex-col rounded-xl border px-3.5 py-2.5 text-left transition ${
                      active
                        ? 'border-uteh-red bg-red-50/70'
                        : 'border-uteh-border hover:bg-uteh-lightGray/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold">{r.name}</span>
                      <span className="rounded bg-uteh-lightGray px-1.5 py-0.5 font-mono text-[10px] text-uteh-muted">
                        {r.slug}
                      </span>
                    </div>
                    {r.description && (
                      <span className="mt-0.5 line-clamp-2 text-[11px] text-uteh-muted">
                        {r.description}
                      </span>
                    )}
                    {r.is_system && (
                      <span className="mt-1 text-[10px] font-bold text-emerald-700">
                        ● Vai trò mặc định hệ thống
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: CRUD Permission Matrix */}
          <div className="flex flex-col gap-4 rounded-2xl border border-uteh-border bg-white p-5 lg:col-span-8">
            {selectedRole ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-uteh-border pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-extrabold">{selectedRole.name}</h2>
                      <span className="rounded-full bg-uteh-lightGray px-2.5 py-0.5 font-mono text-[11px] text-uteh-muted">
                        {selectedRole.slug}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-uteh-muted">
                      Đang cấp{' '}
                      <strong>
                        {checkedCount} / {modules.length * actions.length}
                      </strong>{' '}
                      quyền thao tác.
                      {isProtectedAdmin && ' (Super Admin luôn có toàn quyền và không thể bỏ tick.)'}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {!isProtectedAdmin && (
                      <>
                        <button
                          type="button"
                          onClick={() => setAllCells(true)}
                          className="rounded-lg border border-uteh-border px-3 py-1.5 text-xs font-bold hover:border-uteh-dark"
                        >
                          Chọn tất cả
                        </button>
                        <button
                          type="button"
                          onClick={() => setAllCells(false)}
                          className="rounded-lg border border-uteh-border px-3 py-1.5 text-xs font-bold hover:border-uteh-dark"
                        >
                          Bỏ tất cả
                        </button>
                        <button
                          type="button"
                          disabled={savingMatrix}
                          onClick={handleSaveMatrix}
                          className="rounded-lg bg-uteh-red px-4 py-1.5 text-xs font-bold text-white hover:bg-[#b8141a] disabled:opacity-60"
                        >
                          {savingMatrix ? 'Đang lưu...' : 'Lưu phân quyền'}
                        </button>
                      </>
                    )}
                    {!selectedRole.is_system && (
                      <button
                        type="button"
                        onClick={() => handleDeleteRole(selectedRole)}
                        className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-bold text-uteh-red hover:bg-red-50"
                      >
                        Xóa vai trò
                      </button>
                    )}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead className="border-b border-uteh-border bg-uteh-lightGray uppercase text-uteh-muted">
                      <tr>
                        <th className="px-4 py-3">Phân hệ (Module)</th>
                        {actions.map((act) => (
                          <th key={act} className="px-3 py-3 text-center">
                            <button
                              type="button"
                              disabled={isProtectedAdmin}
                              onClick={() => toggleColumn(act)}
                              title={`Bật/tắt cả cột ${ACTION_LABELS[act] || act}`}
                              className="font-extrabold uppercase hover:text-uteh-red disabled:cursor-default"
                            >
                              {ACTION_LABELS[act] || act}
                            </button>
                          </th>
                        ))}
                        <th className="px-3 py-3 text-center">Hàng</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-uteh-border">
                      {modules.map((mod) => (
                        <tr key={mod.key} className="hover:bg-zinc-50">
                          <td className="px-4 py-2.5 font-semibold">{mod.label}</td>
                          {actions.map((act) => {
                            const checked = isProtectedAdmin || Boolean(draftMatrix[mod.key]?.[act]);
                            return (
                              <td key={act} className="px-3 py-2.5 text-center">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  disabled={isProtectedAdmin}
                                  onChange={() => toggleCell(mod.key, act)}
                                  aria-label={`${mod.label} - ${ACTION_LABELS[act] || act}`}
                                  className="h-4 w-4 cursor-pointer accent-uteh-red disabled:cursor-not-allowed disabled:opacity-60"
                                />
                              </td>
                            );
                          })}
                          <td className="px-3 py-2.5 text-center">
                            {!isProtectedAdmin && (
                              <button
                                type="button"
                                onClick={() => toggleRow(mod.key)}
                                className="text-[11px] font-bold text-uteh-muted hover:text-uteh-red"
                              >
                                Đảo
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="py-12 text-center text-sm text-uteh-muted">
                Chọn một vai trò ở cột bên trái để chỉnh ma trận phân quyền.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
