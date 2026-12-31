import { useCallback, useEffect, useState } from 'react';
import {
  clearSystemCache,
  createDatabaseBackup,
  downloadDatabaseBackup,
  getInfrastructureStatus,
} from '../services/adminService';

export default function InfrastructureTab({ showToast }) {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [backingUp, setBackingUp] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [error, setError] = useState('');

  const loadStatus = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getInfrastructureStatus();
      setStatus(res);
    } catch {
      setError('Không tải được thông số hạ tầng.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  const handleBackup = async () => {
    setBackingUp(true);
    try {
      const res = await createDatabaseBackup();
      showToast(res.message || 'Đã tạo bản sao lưu cơ sở dữ liệu.');
      if (res.backups) {
        setStatus((prev) => (prev ? { ...prev, backups: res.backups } : prev));
      } else {
        await loadStatus();
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Sao lưu thất bại.');
    } finally {
      setBackingUp(false);
    }
  };

  const handleClearCache = async () => {
    setClearing(true);
    try {
      const res = await clearSystemCache();
      showToast(res.message || 'Đã xóa bộ nhớ đệm.');
    } catch {
      showToast('Không thể xóa cache.');
    } finally {
      setClearing(false);
    }
  };

  const db = status?.database;
  const rt = status?.runtime;
  const mail = status?.mail;
  const backups = status?.backups || [];
  const diskUsedPct =
    rt && rt.disk_total_gb > 0
      ? Math.round(((rt.disk_total_gb - rt.disk_free_gb) / rt.disk_total_gb) * 100)
      : 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Hạ tầng &amp; Sao lưu hệ thống</h1>
          <p className="mt-0.5 text-xs text-uteh-muted">
            Theo dõi sức khỏe MySQL, PHP/Laravel, ổ đĩa, cấu hình SMTP (đã ẩn mật khẩu) và sao lưu cơ sở dữ liệu (.sql).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={loadStatus}
            disabled={loading}
            className="rounded-xl border border-uteh-border bg-white px-4 py-2 text-xs font-bold text-uteh-dark hover:border-uteh-dark"
          >
            ↻ Kiểm tra lại
          </button>
          <button
            type="button"
            onClick={handleClearCache}
            disabled={clearing}
            className="rounded-xl bg-uteh-dark px-4 py-2 text-xs font-bold text-white transition hover:bg-zinc-700 disabled:opacity-60"
          >
            {clearing ? 'Đang xóa...' : 'Xóa cache hệ thống'}
          </button>
          <button
            type="button"
            onClick={handleBackup}
            disabled={backingUp}
            className="rounded-xl bg-uteh-red px-4 py-2 text-xs font-bold text-white transition hover:bg-[#b8141a] disabled:opacity-60"
          >
            {backingUp ? 'Đang sao lưu...' : '+ Chạy backup ngay'}
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-uteh-red">
          {error}
        </div>
      )}

      {/* 3 Health Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Database Card */}
        <div className="rounded-2xl border border-uteh-border bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-uteh-muted">Cơ sở dữ liệu</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                db?.ok ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
              }`}
            >
              {db?.ok ? 'Hoạt động' : loading ? 'Đang kiểm tra' : 'Mất kết nối'}
            </span>
          </div>
          <div className="mt-3 flex flex-col gap-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-uteh-muted">Tên DB</span>
              <strong className="font-mono">{db?.name || '—'}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-uteh-muted">Phiên bản</span>
              <strong>{db?.version || '—'}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-uteh-muted">Số bảng</span>
              <strong>{db?.tables ?? '—'}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-uteh-muted">Dung lượng</span>
              <strong>{db ? `${db.size_mb} MB` : '—'}</strong>
            </div>
          </div>
        </div>

        {/* Runtime & Disk Card */}
        <div className="rounded-2xl border border-uteh-border bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-uteh-muted">Máy chủ &amp; Ổ đĩa</span>
            <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-700">
              {rt?.env || '—'}
            </span>
          </div>
          <div className="mt-3 flex flex-col gap-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-uteh-muted">PHP / Laravel</span>
              <strong>
                {rt ? `${rt.php} / ${rt.laravel}` : '—'}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-uteh-muted">Cache / Queue</span>
              <strong>{rt ? `${rt.cache_driver} / ${rt.queue_driver}` : '—'}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-uteh-muted">Debug mode</span>
              <strong className={rt?.debug ? 'text-amber-600' : 'text-emerald-600'}>
                {rt ? (rt.debug ? 'BẬT (local)' : 'TẮT (production)') : '—'}
              </strong>
            </div>
            <div className="mt-1">
              <div className="mb-1 flex justify-between text-[11px]">
                <span className="text-uteh-muted">Dung lượng ổ đĩa</span>
                <strong>
                  {rt ? `Còn trống ${rt.disk_free_gb} / ${rt.disk_total_gb} GB` : '—'}
                </strong>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-uteh-lightGray">
                <div
                  className="h-full rounded-full bg-sky-500"
                  style={{ width: `${Math.min(100, Math.max(0, diskUsedPct))}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mail / SMTP Card */}
        <div className="rounded-2xl border border-uteh-border bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-uteh-muted">Email / SMTP</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                mail?.configured ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
              }`}
            >
              {mail?.configured ? 'Đã cấu hình SMTP' : 'Chưa cấu hình'}
            </span>
          </div>
          <div className="mt-3 flex flex-col gap-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-uteh-muted">Mailer</span>
              <strong className="uppercase">{mail?.mailer || '—'}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-uteh-muted">Máy chủ SMTP</span>
              <strong className="font-mono">
                {mail?.host ? `${mail.host}:${mail.port}` : '—'}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-uteh-muted">Người gửi</span>
              <strong className="truncate max-w-[180px]">{mail?.from_address || '—'}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-uteh-muted">Mật khẩu ứng dụng</span>
              <span className="font-mono text-emerald-600">•••••••• (đã bảo vệ)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Backups table */}
      <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
        <div className="flex items-center justify-between border-b border-uteh-border px-5 py-3.5">
          <span className="text-sm font-extrabold">Danh sách bản sao lưu cơ sở dữ liệu (.sql)</span>
          <span className="text-xs text-uteh-muted">{backups.length} bản lưu</span>
        </div>
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
            <tr>
              <th className="px-4 py-3">Tên tệp</th>
              <th className="px-4 py-3">Dung lượng</th>
              <th className="px-4 py-3">Ngày tạo</th>
              <th className="px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-uteh-border">
            {backups.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-8 text-center text-uteh-muted">
                  Chưa có bản sao lưu nào. Bấm <strong>“+ Chạy backup ngay”</strong> để xuất toàn bộ CSDL ra tệp .sql.
                </td>
              </tr>
            ) : (
              backups.map((b) => (
                <tr key={b.name} className="hover:bg-zinc-50">
                  <td className="px-4 py-3 font-mono text-xs font-semibold">{b.name}</td>
                  <td className="px-4 py-3 text-xs">{b.size_kb} KB</td>
                  <td className="px-4 py-3 text-xs text-uteh-muted">
                    {new Date(b.created_at).toLocaleString('vi-VN')}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => downloadDatabaseBackup(b.name)}
                      className="rounded-lg bg-uteh-dark px-3 py-1.5 text-xs font-bold text-white transition hover:bg-uteh-red"
                    >
                      ↓ Tải xuống (.sql)
                    </button>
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
