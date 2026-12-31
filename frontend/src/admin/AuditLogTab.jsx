import { useCallback, useEffect, useState } from 'react';
import { getActivityLogs } from '../services/adminService';

const actionBadge = (action = '') => {
  if (action.includes('delete') || action.includes('emptied')) return 'bg-red-100 text-red-700';
  if (action.includes('create') || action.includes('restore')) return 'bg-emerald-100 text-emerald-700';
  if (action.includes('login')) return 'bg-sky-100 text-sky-700';
  if (action.includes('backup') || action.includes('cache')) return 'bg-violet-100 text-violet-700';
  return 'bg-amber-100 text-amber-800';
};

export default function AuditLogTab() {
  const [logs, setLogs] = useState([]);
  const [actions, setActions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ q: '', action: '', from: '', to: '' });

  const loadLogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.q.trim()) params.q = filters.q.trim();
      if (filters.action) params.action = filters.action;
      if (filters.from) params.from = filters.from;
      if (filters.to) params.to = filters.to;
      const res = await getActivityLogs(params);
      setLogs(Array.isArray(res?.data) ? res.data : []);
      setActions(Array.isArray(res?.actions) ? res.actions : []);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Nhật ký hoạt động (Audit Log)</h1>
          <p className="mt-0.5 text-xs text-uteh-muted">
            Lưu vết toàn bộ thao tác đăng nhập, sửa nội dung, phân quyền, sao lưu và xóa dữ liệu kèm địa chỉ IP.
          </p>
        </div>
        <button
          type="button"
          onClick={loadLogs}
          className="rounded-lg border border-uteh-border bg-white px-3.5 py-2 text-xs font-bold text-uteh-dark transition hover:border-uteh-dark"
        >
          ↻ Làm mới
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-uteh-border bg-white p-4 md:grid-cols-12">
        <input
          type="search"
          placeholder="Tìm theo người dùng, mô tả, IP..."
          value={filters.q}
          onChange={(e) => setFilters((p) => ({ ...p, q: e.target.value }))}
          className="h-10 rounded-xl border border-uteh-border px-3 text-sm outline-none focus:border-uteh-red md:col-span-4"
        />
        <select
          value={filters.action}
          onChange={(e) => setFilters((p) => ({ ...p, action: e.target.value }))}
          className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-sm md:col-span-3"
        >
          <option value="">Tất cả hành động</option>
          {actions.map((act) => (
            <option key={act} value={act}>
              {act}
            </option>
          ))}
        </select>
        <input
          type="date"
          aria-label="Từ ngày"
          value={filters.from}
          onChange={(e) => setFilters((p) => ({ ...p, from: e.target.value }))}
          className="h-10 rounded-xl border border-uteh-border px-3 text-xs md:col-span-2"
        />
        <input
          type="date"
          aria-label="Đến ngày"
          value={filters.to}
          onChange={(e) => setFilters((p) => ({ ...p, to: e.target.value }))}
          className="h-10 rounded-xl border border-uteh-border px-3 text-xs md:col-span-2"
        />
        <button
          type="button"
          onClick={() => setFilters({ q: '', action: '', from: '', to: '' })}
          className="h-10 whitespace-nowrap rounded-xl border border-uteh-border px-2.5 text-xs font-bold text-uteh-muted hover:text-uteh-dark md:col-span-1"
        >
          Xóa lọc
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
            <tr>
              <th className="px-4 py-3">Thời gian</th>
              <th className="px-4 py-3">Người thực hiện</th>
              <th className="px-4 py-3">Hành động</th>
              <th className="px-4 py-3">Chi tiết</th>
              <th className="px-4 py-3">Địa chỉ IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-uteh-border">
            {loading ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-uteh-muted">
                  Đang tải nhật ký hoạt động...
                </td>
              </tr>
            ) : logs.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-uteh-muted">
                  Chưa có bản ghi nhật ký nào khớp bộ lọc.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-zinc-50">
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-uteh-muted">
                    {log.created_at
                      ? new Date(log.created_at).toLocaleString('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit',
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                        })
                      : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold">{log.user_name || 'Hệ thống'}</div>
                    <div className="text-[11px] uppercase text-uteh-muted">{log.user_role}</div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${actionBadge(
                        log.action
                      )}`}
                    >
                      {log.action}
                    </span>
                  </td>
                  <td className="max-w-[360px] px-4 py-3 text-xs leading-relaxed">
                    {log.description}
                    {log.target_type && log.target_id ? (
                      <span className="ml-1.5 text-[11px] text-uteh-muted">
                        [{log.target_type} #{log.target_id}]
                      </span>
                    ) : null}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-uteh-muted">
                    {log.ip_address || '—'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
