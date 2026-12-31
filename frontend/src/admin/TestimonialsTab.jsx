import { useEffect, useState } from 'react';
import {
  createAdminTestimonial,
  deleteAdminTestimonial,
  getAdminTestimonials,
  updateAdminTestimonial,
} from '../services/adminService';

const emptyForm = {
  id: null,
  author_name: '',
  author_role: '',
  quote_vi: '',
  quote_en: '',
  consent_approved: true,
  sort_order: 1,
};

export default function TestimonialsTab({ showToast, onRequestConfirm }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await getAdminTestimonials();
      setItems(Array.isArray(res?.data) ? res.data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        author_name: form.author_name,
        author_role: form.author_role,
        quote_vi: form.quote_vi,
        quote_en: form.quote_en || null,
        consent_approved: Boolean(form.consent_approved),
        sort_order: Number(form.sort_order) || 0,
      };
      if (form.id) {
        await updateAdminTestimonial(form.id, payload);
        showToast('Đã cập nhật phản hồi khách hàng.');
      } else {
        await createAdminTestimonial(payload);
        showToast('Đã thêm phản hồi khách hàng mới.');
      }
      setShowForm(false);
      setForm(emptyForm);
      await loadItems();
    } finally {
      setSaving(false);
    }
  };

  const handleToggleApproved = async (item) => {
    const nextValue = !item.consent_approved;
    // Optimistic update: switch immediately with zero loading flicker
    setItems((prev) =>
      prev.map((row) =>
        row.id === item.id ? { ...row, consent_approved: nextValue } : row
      )
    );
    try {
      await updateAdminTestimonial(item.id, {
        ...item,
        consent_approved: nextValue,
      });
      showToast(
        nextValue
          ? 'Đã duyệt & hiển thị phản hồi trên trang chủ.'
          : 'Đã ẩn phản hồi khỏi trang chủ.'
      );
    } catch {
      // Revert on failure
      setItems((prev) =>
        prev.map((row) =>
          row.id === item.id ? { ...row, consent_approved: item.consent_approved } : row
        )
      );
      showToast('Không thể cập nhật trạng thái hiển thị.', 'error');
    }
  };

  const handleDelete = (item) => {
    onRequestConfirm({
      title: 'Chuyển phản hồi vào thùng rác',
      message:
        'Đánh giá này sẽ tạm ẩn khỏi mục “Khách hàng nói gì về chúng tôi” và có thể khôi phục trong Thùng rác.',
      itemLabel: `${item.author_name} (${item.author_role})`,
      onConfirm: async () => {
        await deleteAdminTestimonial(item.id);
        showToast('Đã chuyển phản hồi vào thùng rác.');
        await loadItems();
      },
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Quản lý Phản hồi khách hàng</h1>
          <p className="mt-0.5 text-xs text-uteh-muted">
            Thêm, sửa, duyệt hiển thị và sắp xếp các trích dẫn ở mục{' '}
            <strong>“Khách hàng nói gì về chúng tôi”</strong> trên trang chủ (song ngữ VI / EN).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm({ ...emptyForm, sort_order: items.length + 1 });
            setShowForm(true);
          }}
          className="rounded-full bg-uteh-red px-5 py-2.5 text-xs font-bold text-white hover:bg-[#b8141a]"
        >
          + Thêm phản hồi
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-uteh-border bg-white p-6 md:grid-cols-2"
        >
          <div className="text-base font-bold md:col-span-2">
            {form.id ? 'Chỉnh sửa phản hồi khách hàng' : 'Thêm phản hồi khách hàng mới'}
          </div>

          <label className="flex flex-col gap-1 text-xs font-semibold">
            Tên người đánh giá *
            <input
              required
              type="text"
              placeholder="VD: Thượng tá Nguyễn Văn Minh"
              value={form.author_name}
              onChange={(e) => setForm((p) => ({ ...p, author_name: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs font-semibold">
            Chức vụ / Đơn vị *
            <input
              required
              type="text"
              placeholder="VD: Trưởng phòng CNTT, Bệnh viện Đa khoa..."
              value={form.author_role}
              onChange={(e) => setForm((p) => ({ ...p, author_role: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
            Nội dung phản hồi (Tiếng Việt) *
            <textarea
              required
              rows={3}
              placeholder="Nhập trích dẫn đánh giá thực tế của khách hàng..."
              value={form.quote_vi}
              onChange={(e) => setForm((p) => ({ ...p, quote_vi: e.target.value }))}
              className="rounded-xl border border-uteh-border p-3 text-sm font-normal"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
            Nội dung phản hồi (English - tùy chọn)
            <textarea
              rows={2}
              placeholder="Optional English quote..."
              value={form.quote_en || ''}
              onChange={(e) => setForm((p) => ({ ...p, quote_en: e.target.value }))}
              className="rounded-xl border border-uteh-border p-3 text-sm font-normal"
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

          <label className="flex items-center gap-2 self-end pb-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={Boolean(form.consent_approved)}
              onChange={(e) => setForm((p) => ({ ...p, consent_approved: e.target.checked }))}
              className="h-4 w-4 accent-uteh-red"
            />
            Đã xin phép &amp; hiển thị trên trang chủ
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
              {saving ? 'Đang lưu...' : 'Lưu phản hồi'}
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Khách hàng</th>
              <th className="px-4 py-3">Nội dung phản hồi</th>
              <th className="px-4 py-3">Hiển thị</th>
              <th className="px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-uteh-border">
            {loading ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-uteh-muted">
                  Đang tải danh sách phản hồi khách hàng...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-uteh-muted">
                  Chưa có phản hồi khách hàng nào.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="align-top hover:bg-zinc-50">
                  <td className="px-4 py-3 text-xs text-uteh-muted">{item.sort_order}</td>
                  <td className="min-w-[200px] px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8E141C] to-[#1E293B] text-xs font-extrabold text-white">
                        {item.author_name?.charAt(0) || 'U'}
                      </span>
                      <div>
                        <div className="font-bold">{item.author_name}</div>
                        <div className="text-xs text-uteh-muted">{item.author_role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="max-w-[440px] px-4 py-3">
                    <div className="line-clamp-3 text-xs leading-relaxed">“{item.quote_vi}”</div>
                    {item.quote_en && (
                      <div className="mt-1 line-clamp-2 text-[11px] italic text-uteh-muted">
                        EN: “{item.quote_en}”
                      </div>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleToggleApproved(item)}
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        item.consent_approved
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-zinc-200 text-zinc-600'
                      }`}
                    >
                      {item.consent_approved ? 'Đang hiển thị' : 'Đang ẩn'}
                    </button>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setForm(item);
                        setShowForm(true);
                      }}
                      className="mr-3 text-xs font-bold text-uteh-dark hover:text-uteh-red"
                    >
                      Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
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
