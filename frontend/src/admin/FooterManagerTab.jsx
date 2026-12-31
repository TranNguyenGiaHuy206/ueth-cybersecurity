import { useEffect, useState } from 'react';
import {
  getAdminFooter,
  resetAdminFooter,
  updateAdminFooter,
} from '../services/adminService';

const COLUMNS = [
  { key: 'solutions', title: 'Cột 1: Giải pháp' },
  { key: 'services', title: 'Cột 2: Dịch vụ' },
  { key: 'resources', title: 'Cột 3: Tài nguyên' },
];

export default function FooterManagerTab({ showToast }) {
  const [footer, setFooter] = useState({ solutions: [], services: [], resources: [] });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadFooter = async () => {
    setLoading(true);
    try {
      const res = await getAdminFooter();
      if (res?.data) {
        setFooter(res.data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFooter();
  }, []);

  const updateItem = (colKey, idx, field, value) => {
    setFooter((prev) => ({
      ...prev,
      [colKey]: prev[colKey].map((item, i) => (i === idx ? { ...item, [field]: value } : item)),
    }));
  };

  const addItem = (colKey) => {
    setFooter((prev) => ({
      ...prev,
      [colKey]: [
        ...prev[colKey],
        { label_vi: 'Liên kết mới', label_en: 'New Link', href: '/tai-nguyen' },
      ],
    }));
  };

  const removeItem = (colKey, idx) => {
    setFooter((prev) => ({
      ...prev,
      [colKey]: prev[colKey].filter((_, i) => i !== idx),
    }));
  };

  const moveItem = (colKey, idx, delta) => {
    setFooter((prev) => {
      const arr = [...prev[colKey]];
      const target = idx + delta;
      if (target < 0 || target >= arr.length) return prev;
      [arr[idx], arr[target]] = [arr[target], arr[idx]];
      return { ...prev, [colKey]: arr };
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await updateAdminFooter(footer);
      showToast(res.message || 'Đã lưu menu Footer.');
      if (res.data) setFooter(res.data);
    } catch (err) {
      showToast(err.response?.data?.message || 'Lỗi khi lưu Footer.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    try {
      const res = await resetAdminFooter();
      showToast(res.message || 'Đã khôi phục menu Footer mặc định.');
      if (res.data) setFooter(res.data);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="py-10 text-sm text-uteh-muted">Đang tải cấu hình menu Footer...</div>;
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Chỉnh sửa Menu Chân trang (Footer)</h1>
          <p className="mt-0.5 text-xs text-uteh-muted">
            Tùy chỉnh tên hiển thị (VI/EN), đường dẫn và thứ tự các liên kết ở 3 cột Footer. Áp dụng ngay trên trang chủ.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={handleReset}
            className="rounded-xl border border-uteh-border bg-white px-4 py-2 text-xs font-bold text-uteh-dark hover:border-uteh-dark disabled:opacity-50"
          >
            Khôi phục mặc định
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="rounded-xl bg-uteh-red px-5 py-2 text-xs font-bold text-white hover:bg-[#b8141a] disabled:opacity-60"
          >
            {saving ? 'Đang lưu...' : 'Lưu Menu Footer'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {COLUMNS.map((col) => {
          const list = footer[col.key] || [];
          return (
            <div
              key={col.key}
              className="flex flex-col gap-3 rounded-2xl border border-uteh-border bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold">{col.title}</h2>
                <button
                  type="button"
                  onClick={() => addItem(col.key)}
                  className="rounded-lg bg-uteh-lightGray px-2.5 py-1 text-xs font-bold text-uteh-dark hover:bg-uteh-red hover:text-white"
                >
                  + Thêm
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {list.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-2 rounded-xl border border-uteh-border bg-uteh-lightGray/40 p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-uteh-muted">Mục #{idx + 1}</span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveItem(col.key, idx, -1)}
                          disabled={idx === 0}
                          className="rounded px-1.5 py-0.5 text-xs font-bold hover:bg-white disabled:opacity-30"
                          title="Di chuyển lên"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          onClick={() => moveItem(col.key, idx, 1)}
                          disabled={idx === list.length - 1}
                          className="rounded px-1.5 py-0.5 text-xs font-bold hover:bg-white disabled:opacity-30"
                          title="Di chuyển xuống"
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(col.key, idx)}
                          className="ml-1 rounded px-1.5 py-0.5 text-xs font-bold text-uteh-red hover:bg-red-50"
                          title="Xóa liên kết"
                        >
                          ✕
                        </button>
                      </div>
                    </div>

                    <input
                      type="text"
                      placeholder="Tên tiếng Việt"
                      value={item.label_vi || ''}
                      onChange={(e) => updateItem(col.key, idx, 'label_vi', e.target.value)}
                      className="h-9 rounded-lg border border-uteh-border bg-white px-2.5 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Tên tiếng Anh"
                      value={item.label_en || ''}
                      onChange={(e) => updateItem(col.key, idx, 'label_en', e.target.value)}
                      className="h-9 rounded-lg border border-uteh-border bg-white px-2.5 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Đường dẫn (VD: /linh-vuc)"
                      value={item.href || ''}
                      onChange={(e) => updateItem(col.key, idx, 'href', e.target.value)}
                      className="h-9 rounded-lg border border-uteh-border bg-white px-2.5 font-mono text-[11px]"
                    />
                  </div>
                ))}
                {list.length === 0 && (
                  <p className="py-4 text-center text-xs text-uteh-muted">
                    Chưa có liên kết nào trong cột này.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
