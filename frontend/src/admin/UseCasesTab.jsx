import { useEffect, useState } from 'react';
import {
  createAdminUseCase,
  deleteAdminUseCase,
  getAdminUseCases,
  updateAdminUseCase,
} from '../services/adminService';

const TAG_OPTIONS = ['Công an', 'Y tế', 'An ninh mạng', 'Tuân thủ', 'Doanh nghiệp'];

const TAG_BADGE = {
  'Công an': 'bg-red-100 text-red-700',
  'Y tế': 'bg-sky-100 text-sky-700',
  'An ninh mạng': 'bg-emerald-100 text-emerald-700',
  'Tuân thủ': 'bg-violet-100 text-violet-700',
  'Doanh nghiệp': 'bg-amber-100 text-amber-800',
};

const emptyForm = {
  id: null,
  tag: 'Công an',
  title_vi: '',
  title_en: '',
  description_vi: '',
  description_en: '',
  content_vi: '',
  content_en: '',
  slug: '',
  sort_order: 1,
  is_active: true,
};

export default function UseCasesTab({ showToast, onRequestConfirm }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterTag, setFilterTag] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await getAdminUseCases();
      setItems(Array.isArray(res?.data) ? res.data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const filtered = filterTag ? items.filter((item) => item.tag === filterTag) : items;

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        tag: form.tag,
        title_vi: form.title_vi,
        title_en: form.title_en || null,
        description_vi: form.description_vi,
        description_en: form.description_en || null,
        content_vi: form.content_vi || null,
        content_en: form.content_en || null,
        slug: form.slug || null,
        sort_order: Number(form.sort_order) || 0,
        is_active: Boolean(form.is_active),
      };
      if (form.id) {
        await updateAdminUseCase(form.id, payload);
        showToast('Đã cập nhật bài viết ứng dụng thực tế.');
      } else {
        await createAdminUseCase(payload);
        showToast('Đã thêm bài viết ứng dụng thực tế mới.');
      }
      setShowForm(false);
      setForm(emptyForm);
      await loadItems();
    } catch (err) {
      const firstErr = err.response?.data?.errors
        ? Object.values(err.response.data.errors)[0]?.[0]
        : null;
      showToast(firstErr || err.response?.data?.message || 'Không thể lưu bài viết.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (item) => {
    const nextValue = !item.is_active;
    // Optimistic update: flip instantly without loading flicker
    setItems((prev) =>
      prev.map((row) =>
        row.id === item.id ? { ...row, is_active: nextValue } : row
      )
    );
    try {
      await updateAdminUseCase(item.id, {
        ...item,
        is_active: nextValue,
      });
      showToast(
        nextValue
          ? `Đã bật hiển thị “${item.title_vi}”.`
          : `Đã ẩn “${item.title_vi}” khỏi trang chủ.`
      );
    } catch {
      setItems((prev) =>
        prev.map((row) =>
          row.id === item.id ? { ...row, is_active: item.is_active } : row
        )
      );
      showToast('Không thể cập nhật trạng thái hiển thị.', 'error');
    }
  };

  const handleDelete = (item) => {
    onRequestConfirm({
      title: 'Chuyển ca ứng dụng vào thùng rác',
      message:
        'Bài viết này sẽ tạm ẩn khỏi mục “Khách hàng đang ứng dụng giải pháp của chúng tôi như thế nào” và có thể khôi phục trong Thùng rác.',
      itemLabel: `${item.tag}: ${item.title_vi}`,
      onConfirm: async () => {
        await deleteAdminUseCase(item.id);
        showToast('Đã chuyển bài viết vào thùng rác.');
        await loadItems();
      },
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Quản lý Ca ứng dụng thực tế</h1>
          <p className="mt-0.5 text-xs text-uteh-muted">
            Thêm/sửa bài viết hiển thị ở mục{' '}
            <strong>“Khách hàng đang ứng dụng giải pháp của chúng tôi như thế nào”</strong> (tự phân trang 8 bài / trang ngoài trang chủ).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={filterTag}
            onChange={(e) => setFilterTag(e.target.value)}
            className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-xs font-bold"
          >
            <option value="">Tất cả nhóm ({items.length})</option>
            {TAG_OPTIONS.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              setForm({ ...emptyForm, sort_order: items.length + 1 });
              setShowForm(true);
            }}
            className="rounded-full bg-uteh-red px-5 py-2.5 text-xs font-bold text-white hover:bg-[#b8141a]"
          >
            + Thêm bài viết
          </button>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-uteh-border bg-white p-6 md:grid-cols-2"
        >
          <div className="text-base font-bold md:col-span-2">
            {form.id ? 'Chỉnh sửa ca ứng dụng thực tế' : 'Thêm ca ứng dụng thực tế mới'}
          </div>

          <label className="flex flex-col gap-1 text-xs font-semibold">
            Nhóm / Lĩnh vực *
            <select
              value={form.tag}
              onChange={(e) => setForm((p) => ({ ...p, tag: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-sm font-normal"
            >
              {TAG_OPTIONS.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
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
            Tiêu đề (Tiếng Việt) *
            <input
              required
              type="text"
              placeholder="VD: Giám sát kho vận thông minh cho doanh nghiệp"
              value={form.title_vi}
              onChange={(e) => setForm((p) => ({ ...p, title_vi: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
            Mô tả ngắn trên thẻ (Tiếng Việt) *
            <textarea
              required
              rows={2}
              placeholder="Mô tả ngắn gọn 1–2 câu hiển thị ngoài trang chủ..."
              value={form.description_vi}
              onChange={(e) => setForm((p) => ({ ...p, description_vi: e.target.value }))}
              className="rounded-xl border border-uteh-border p-3 text-sm font-normal"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
            Nội dung chi tiết bài viết (Tiếng Việt - tùy chọn)
            <textarea
              rows={4}
              placeholder="Nếu để trống, trang chi tiết sẽ hiển thị bộ năng lực & quy trình triển khai chuẩn theo lĩnh vực..."
              value={form.content_vi || ''}
              onChange={(e) => setForm((p) => ({ ...p, content_vi: e.target.value }))}
              className="rounded-xl border border-uteh-border p-3 text-sm font-normal"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs font-semibold">
            Tiêu đề (English - tùy chọn)
            <input
              type="text"
              value={form.title_en || ''}
              onChange={(e) => setForm((p) => ({ ...p, title_en: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs font-semibold">
            Đường dẫn slug (tự tạo nếu để trống)
            <input
              type="text"
              placeholder="vd: giam-sat-kho-van-thong-minh"
              value={form.slug || ''}
              onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
              className="h-10 rounded-xl border border-uteh-border px-3 font-mono text-xs font-normal"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
            Mô tả ngắn (English - tùy chọn)
            <textarea
              rows={2}
              value={form.description_en || ''}
              onChange={(e) => setForm((p) => ({ ...p, description_en: e.target.value }))}
              className="rounded-xl border border-uteh-border p-3 text-sm font-normal"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
            Nội dung chi tiết (English - tùy chọn)
            <textarea
              rows={3}
              value={form.content_en || ''}
              onChange={(e) => setForm((p) => ({ ...p, content_en: e.target.value }))}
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
              {saving ? 'Đang lưu...' : 'Lưu bài viết'}
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Nhóm</th>
              <th className="px-4 py-3">Tiêu đề &amp; Mô tả</th>
              <th className="px-4 py-3">Hiển thị</th>
              <th className="px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-uteh-border">
            {loading ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-uteh-muted">
                  Đang tải danh sách ca ứng dụng...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-uteh-muted">
                  Chưa có bài viết ứng dụng thực tế nào khớp bộ lọc.
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr key={item.id} className="align-top hover:bg-zinc-50">
                  <td className="px-4 py-3 text-xs text-uteh-muted">{item.sort_order}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        TAG_BADGE[item.tag] || 'bg-zinc-100 text-zinc-700'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </td>
                  <td className="max-w-[440px] px-4 py-3">
                    <div className="font-bold">{item.title_vi}</div>
                    <div className="mt-0.5 line-clamp-2 text-xs text-uteh-muted">
                      {item.description_vi}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleToggleActive(item)}
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        item.is_active
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-zinc-200 text-zinc-600'
                      }`}
                    >
                      {item.is_active ? 'Đang hiển thị' : 'Đang ẩn'}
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
