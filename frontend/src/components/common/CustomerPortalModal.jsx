import { useEffect, useState } from 'react';
import { getMyPocRequests } from '../../services/authService';

const statusMeta = {
  new: { vi: 'Mới tiếp nhận', en: 'New', cls: 'bg-red-100 text-red-700' },
  contacted: { vi: 'Đã liên hệ', en: 'Contacted', cls: 'bg-amber-100 text-amber-800' },
  poc_scheduled: { vi: 'Đã hẹn lịch PoC', en: 'PoC Scheduled', cls: 'bg-emerald-100 text-emerald-700' },
};

const sectorMeta = {
  police: { vi: 'Công an số', en: 'Digital Public Safety' },
  health: { vi: 'Y tế số', en: 'Digital Healthcare' },
  cyber: { vi: 'An ninh mạng', en: 'Cybersecurity' },
};

export default function CustomerPortalModal({
  isOpen,
  user,
  onClose,
  onNewPoc,
  onOpenAdmin,
  onLogout,
  lang,
}) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  const isEn = lang === 'en';

  useEffect(() => {
    if (!isOpen || !user) return;
    setLoading(true);
    getMyPocRequests()
      .then((res) => setRequests(res.data || []))
      .catch(() => setRequests([]))
      .finally(() => setLoading(false));
  }, [isOpen, user]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !user) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Customer Portal' : 'Hồ sơ & Đơn PoC của tôi'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-uteh-border bg-white text-uteh-dark shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 bg-uteh-dark px-6 py-5 text-white">
          <div>
            <span className="rounded-full bg-uteh-red px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
              {user.role === 'admin'
                ? isEn
                  ? 'Administrator'
                  : 'Quản trị viên'
                : isEn
                  ? 'Customer Account'
                  : 'Tài khoản Khách hàng'}
            </span>
            <h3 className="mt-2 text-lg font-extrabold">{user.name}</h3>
            <p className="text-xs text-zinc-400">
              {user.organization ? `${user.organization} · ` : ''}
              {user.email}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#3F3F46] px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-uteh-darkSurface"
          >
            {isEn ? 'Close' : 'Đóng'}
          </button>
        </div>

        <div className="p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-uteh-dark">
              {isEn ? 'My Consultation & PoC Requests' : 'Lịch sử yêu cầu tư vấn & PoC'}
            </h4>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNewPoc();
              }}
              className="rounded-full bg-uteh-red px-4 py-1.5 text-xs font-bold text-white hover:bg-[#b8141a]"
            >
              {isEn ? '+ New PoC Request' : '+ Gửi yêu cầu PoC mới'}
            </button>
          </div>

          {loading ? (
            <div className="py-8 text-center text-sm text-uteh-muted">
              {isEn ? 'Loading requests...' : 'Đang tải danh sách đơn...'}
            </div>
          ) : requests.length === 0 ? (
            <div className="rounded-xl border border-dashed border-uteh-border py-8 text-center text-sm text-uteh-muted">
              {isEn
                ? 'You have not submitted any PoC requests yet.'
                : 'Bạn chưa có yêu cầu tư vấn & PoC nào.'}
            </div>
          ) : (
            <div className="max-h-72 overflow-y-auto rounded-xl border border-uteh-border">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
                  <tr>
                    <th className="px-4 py-2.5">{isEn ? 'Sector' : 'Lĩnh vực'}</th>
                    <th className="px-4 py-2.5">{isEn ? 'Organization' : 'Đơn vị'}</th>
                    <th className="px-4 py-2.5">{isEn ? 'Status' : 'Trạng thái'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-uteh-border">
                  {requests.map((req) => {
                    const st = statusMeta[req.status] || statusMeta.new;
                    const sec = sectorMeta[req.sector] || { vi: req.sector, en: req.sector };
                    return (
                      <tr key={req.id}>
                        <td className="px-4 py-3 font-semibold">
                          {isEn ? sec.en : sec.vi}
                        </td>
                        <td className="px-4 py-3 text-uteh-muted">{req.organization}</td>
                        <td className="px-4 py-3">
                          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${st.cls}`}>
                            {isEn ? st.en : st.vi}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-uteh-border pt-4">
            <div>
              {user.role === 'admin' && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAdmin();
                  }}
                  className="rounded-full border border-uteh-dark px-4 py-2 text-xs font-bold text-uteh-dark hover:bg-uteh-dark hover:text-white"
                >
                  {isEn ? 'Open Admin Dashboard →' : 'Mở Trang Quản trị (/admin) →'}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={async () => {
                await onLogout();
                onClose();
              }}
              className="rounded-full border border-red-200 bg-red-50 px-5 py-2 text-xs font-bold text-uteh-red hover:bg-red-100"
            >
              {isEn ? 'Sign Out' : 'Đăng xuất'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
