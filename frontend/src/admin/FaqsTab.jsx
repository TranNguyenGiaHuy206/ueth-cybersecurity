import { useEffect, useState } from 'react';
import {
  createAdminFaq,
  deleteAdminFaq,
  getAdminFaqs,
  updateAdminFaq,
} from '../services/adminService';

const emptyFaq = {
  id: null,
  category: 'Triển khai',
  question_vi: '',
  answer_vi: '',
  question_en: '',
  answer_en: '',
  sort_order: 0,
  is_active: true,
};

export default function FaqsTab({ showToast, onRequestConfirm }) {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyFaq);
  const [saving, setSaving] = useState(false);

  const loadFaqs = async () => {
    setLoading(true);
    try {
      const res = await getAdminFaqs();
      setFaqs(Array.isArray(res?.data) ? res.data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFaqs();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        category: form.category,
        question_vi: form.question_vi,
        answer_vi: form.answer_vi,
        question_en: form.question_en || null,
        answer_en: form.answer_en || null,
        sort_order: Number(form.sort_order) || 0,
        is_active: Boolean(form.is_active),
      };
      if (form.id) {
        await updateAdminFaq(form.id, payload);
        showToast('Đã cập nhật câu hỏi FAQ.');
      } else {
        await createAdminFaq(payload);
        showToast('Đã thêm câu hỏi FAQ mới.');
      }
      setShowForm(false);
      setForm(emptyFaq);
      await loadFaqs();
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (faq) => {
    const nextValue = !faq.is_active;
    // Optimistic update: switch immediately with zero loading flicker
    setFaqs((prev) =>
      prev.map((row) =>
        row.id === faq.id ? { ...row, is_active: nextValue } : row
      )
    );
    try {
      await updateAdminFaq(faq.id, {
        ...faq,
        is_active: nextValue,
      });
      showToast(
        nextValue ? 'Đã bật hiển thị câu hỏi.' : 'Đã ẩn câu hỏi khỏi trang chủ.'
      );
    } catch {
      // Revert on failure
      setFaqs((prev) =>
        prev.map((row) =>
          row.id === faq.id ? { ...row, is_active: faq.is_active } : row
        )
      );
      showToast('Không thể cập nhật trạng thái câu hỏi.', 'error');
    }
  };

  const handleDelete = (faq) => {
    onRequestConfirm({
      title: 'Chuyển FAQ vào thùng rác',
      message: 'Câu hỏi này sẽ tạm ẩn khỏi trang chủ và có thể khôi phục trong Thùng rác.',
      itemLabel: faq.question_vi,
      onConfirm: async () => {
        await deleteAdminFaq(faq.id);
        showToast('Đã chuyển FAQ vào thùng rác.');
        await loadFaqs();
      },
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Quản lý Câu hỏi thường gặp (FAQ)</h1>
          <p className="mt-0.5 text-xs text-uteh-muted">
            Thêm/sửa/bật tắt câu hỏi thường gặp hiển thị trực tiếp trên trang chủ (song ngữ VI / EN).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm({ ...emptyFaq, sort_order: faqs.length + 1 });
            setShowForm(true);
          }}
          className="rounded-full bg-uteh-red px-5 py-2.5 text-xs font-bold text-white hover:bg-[#b8141a]"
        >
          + Thêm câu hỏi
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-uteh-border bg-white p-6 md:grid-cols-2"
        >
          <div className="text-base font-bold md:col-span-2">
            {form.id ? 'Chỉnh sửa câu hỏi FAQ' : 'Thêm câu hỏi FAQ mới'}
          </div>
          <label className="flex flex-col gap-1 text-xs font-semibold">
            Chủ đề
            <input
              type="text"
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
              placeholder="VD: Triển khai, Bảo mật, Doanh nghiệp..."
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold">
            Thứ tự hiển thị
            <input
              type="number"
              min="0"
              value={form.sort_order}
              onChange={(e) => setForm((p) => ({ ...p, sort_order: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
            Câu hỏi (Tiếng Việt) *
            <input
              required
              type="text"
              value={form.question_vi}
              onChange={(e) => setForm((p) => ({ ...p, question_vi: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
            Trả lời (Tiếng Việt) *
            <textarea
              required
              rows={3}
              value={form.answer_vi}
              onChange={(e) => setForm((p) => ({ ...p, answer_vi: e.target.value }))}
              className="rounded-xl border border-uteh-border p-3 text-sm font-normal"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
            Câu hỏi (English - tùy chọn)
            <input
              type="text"
              value={form.question_en || ''}
              onChange={(e) => setForm((p) => ({ ...p, question_en: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
            Trả lời (English - tùy chọn)
            <textarea
              rows={2}
              value={form.answer_en || ''}
              onChange={(e) => setForm((p) => ({ ...p, answer_en: e.target.value }))}
              className="rounded-xl border border-uteh-border p-3 text-sm font-normal"
            />
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold md:col-span-2">
            <input
              type="checkbox"
              checked={Boolean(form.is_active)}
              onChange={(e) => setForm((p) => ({ ...p, is_active: e.target.checked }))}
              className="h-4 w-4 accent-uteh-red"
            />
            Hiển thị trên trang chủ
          </label>
          <div className="flex justify-end gap-2 md:col-span-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-full border border-uteh-border px-4 py-2 text-xs font-bold"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-uteh-red px-5 py-2 text-xs font-bold text-white disabled:opacity-60"
            >
              {saving ? 'Đang lưu...' : 'Lưu FAQ'}
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Chủ đề</th>
              <th className="px-4 py-3">Câu hỏi &amp; Trả lời</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-uteh-border">
            {loading ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-uteh-muted">
                  Đang tải danh sách FAQ...
                </td>
              </tr>
            ) : faqs.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-uteh-muted">
                  Chưa có câu hỏi FAQ nào.
                </td>
              </tr>
            ) : (
              faqs.map((faq) => (
                <tr key={faq.id} className="align-top hover:bg-zinc-50">
                  <td className="px-4 py-3 text-xs text-uteh-muted">{faq.sort_order}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold text-uteh-red">
                      {faq.category}
                    </span>
                  </td>
                  <td className="max-w-[460px] px-4 py-3">
                    <div className="font-bold">{faq.question_vi}</div>
                    <div className="mt-1 line-clamp-2 text-xs text-uteh-muted">{faq.answer_vi}</div>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleToggleActive(faq)}
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        faq.is_active
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-zinc-200 text-zinc-600'
                      }`}
                    >
                      {faq.is_active ? 'Đang bật' : 'Đang ẩn'}
                    </button>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setForm(faq);
                        setShowForm(true);
                      }}
                      className="mr-3 text-xs font-bold text-uteh-dark hover:text-uteh-red"
                    >
                      Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(faq)}
                      className="text-xs font-bold text-uteh-red hover:underline"
                    >
                      Xóa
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
