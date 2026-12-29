import { useEffect, useState } from 'react';
import {
  getAdminLayout,
  resetAdminLayout,
  saveAdminLayout,
} from '../services/adminService';

export default function LayoutManagerTab({ showToast }) {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadLayout = async () => {
    setLoading(true);
    try {
      const res = await getAdminLayout();
      setSections(Array.isArray(res?.data) ? res.data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLayout();
  }, []);

  const moveItem = (index, direction) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= sections.length) return;
    setSections((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(nextIndex, 0, item);
      return copy;
    });
  };

  const toggleItem = (id) => {
    setSections((prev) =>
      prev.map((sec) => (sec.id === id ? { ...sec, enabled: !sec.enabled } : sec))
    );
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await saveAdminLayout(
        sections.map(({ id, enabled }) => ({ id, enabled }))
      );
      setSections(res.data || sections);
      showToast('Đã lưu bố cục trang chủ! Bấm "Xem trang chủ" để kiểm tra.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    try {
      const res = await resetAdminLayout();
      setSections(res.data || []);
      showToast('Đã khôi phục bố cục trang chủ mặc định.');
    } finally {
      setSaving(false);
    }
  };

  const enabledCount = sections.filter((s) => s.enabled).length;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Bố cục Trang chủ</h1>
          <p className="mt-1 text-sm text-uteh-muted">
            Bật/tắt hoặc sắp xếp thứ tự các khối nội dung ngoài trang chủ ({enabledCount}/
            {sections.length} khối đang hiển thị).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={saving || loading}
            onClick={handleReset}
            className="rounded-xl border border-uteh-border bg-white px-4 py-2.5 text-xs font-bold text-uteh-dark transition hover:border-uteh-dark disabled:opacity-60"
          >
            Khôi phục mặc định
          </button>
          <button
            type="button"
            disabled={saving || loading}
            onClick={handleSave}
            className="rounded-xl bg-uteh-red px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#b8141a] disabled:opacity-60"
          >
            {saving ? 'Đang lưu...' : 'Lưu bố cục'}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-uteh-border bg-white">
        {loading ? (
          <div className="p-8 text-center text-sm text-uteh-muted">Đang tải bố cục...</div>
        ) : (
          <ul className="divide-y divide-uteh-border">
            {sections.map((section, idx) => (
              <li
                key={section.id}
                className={`flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 transition ${
                  section.enabled ? 'bg-white' : 'bg-zinc-50/90 opacity-70'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-uteh-dark text-xs font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-uteh-dark">{section.label}</div>
                    <div className="text-[11px] font-mono text-uteh-muted">
                      id: {section.id}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    title="Đưa lên trên"
                    className="rounded-lg border border-uteh-border bg-white px-2.5 py-1.5 text-xs font-bold text-uteh-dark transition hover:border-uteh-dark disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    ↑ Lên
                  </button>
                  <button
                    type="button"
                    disabled={idx === sections.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    title="Đưa xuống dưới"
                    className="rounded-lg border border-uteh-border bg-white px-2.5 py-1.5 text-xs font-bold text-uteh-dark transition hover:border-uteh-dark disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    ↓ Xuống
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleItem(section.id)}
                    className={`min-w-[84px] rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      section.enabled
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        : 'bg-zinc-200 text-zinc-600 hover:bg-zinc-300'
                    }`}
                  >
                    {section.enabled ? 'Đang bật' : 'Đang ẩn'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
