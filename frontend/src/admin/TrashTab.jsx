import { useCallback, useEffect, useState } from 'react';
import {
  emptyTrash,
  forceDeleteTrashItem,
  getTrash,
  restoreTrashItem,
} from '../services/adminService';

export default function TrashTab({ showToast, onRequestConfirm }) {
  const [items, setItems] = useState([]);
  const [types, setTypes] = useState([]);
  const [filterType, setFilterType] = useState('all');
  const [loading, setLoading] = useState(true);

  const loadTrash = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getTrash(filterType);
      setItems(Array.isArray(res?.data) ? res.data : []);
      setTypes(Array.isArray(res?.types) ? res.types : []);
    } finally {
      setLoading(false);
    }
  }, [filterType]);

  useEffect(() => {
    loadTrash();
  }, [loadTrash]);

  const handleRestore = async (item) => {
    const res = await restoreTrashItem(item.type, item.id);
    showToast(res.message || 'Đã khôi phục dữ liệu.');
    await loadTrash();
  };

  const handleForceDelete = (item) => {
    onRequestConfirm({
      title: 'Xóa vĩnh viễn dữ liệu',
      message: 'Mục này sẽ bị xóa vĩnh viễn khỏi cơ sở dữ liệu và không thể khôi phục.',
      itemLabel: `${item.type_label}: ${item.title}`,
      onConfirm: async () => {
        const res = await forceDeleteTrashItem(item.type, item.id);
        showToast(res.message || 'Đã xóa vĩnh viễn.');
        await loadTrash();
      },
    });
  };

  const handleEmptyTrash = () => {
    onRequestConfirm({
      title: 'Dọn sạch toàn bộ thùng rác',
      message: `Toàn bộ ${items.length} mục đang hiển thị (và các mục đã xóa mềm khác) sẽ bị xóa vĩnh viễn.`,
      itemLabel: 'Dọn sạch thùng rác',
      onConfirm: async () => {
        const res = await emptyTrash();
        showToast(res.message || 'Đã dọn sạch thùng rác.');
        await loadTrash();
      },
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Thùng rác (Soft Delete)</h1>
          <p className="mt-0.5 text-xs text-uteh-muted">
            Các bài viết, đơn PoC, tin nhắn liên hệ, đối tác hoặc FAQ bị xóa sẽ tạm lưu tại đây để khôi phục khi cần.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-xs font-bold"
          >
            <option value="all">Tất cả loại dữ liệu</option>
            {types.map((t) => (
              <option key={t.key} value={t.key}>
                {t.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={handleEmptyTrash}
            className="h-10 rounded-xl bg-uteh-red px-4 text-xs font-bold text-white transition hover:bg-[#b8141a] disabled:opacity-50"
          >
            Dọn sạch thùng rác
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
            <tr>
              <th className="px-4 py-3">Loại dữ liệu</th>
              <th className="px-4 py-3">Tiêu đề / Tên</th>
              <th className="px-4 py-3">Thời điểm xóa</th>
              <th className="px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-uteh-border">
            {loading ? (
              <tr>
                <td colSpan="4" className="px-4 py-8 text-center text-uteh-muted">
                  Đang tải thùng rác...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-10 text-center text-uteh-muted">
                  Thùng rác đang trống. Không có mục nào cần khôi phục.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={`${item.type}-${item.id}`} className="hover:bg-zinc-50">
                  <td className="px-4 py-3">
                    <span className="inline-block rounded-full bg-uteh-lightGray px-2.5 py-0.5 text-xs font-bold">
                      {item.type_label}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold">{item.title}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-uteh-muted">
                    {item.deleted_at
                      ? new Date(item.deleted_at).toLocaleString('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit',
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                        })
                      : '—'}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleRestore(item)}
                      className="mr-3 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                    >
                      Khôi phục
                    </button>
                    <button
                      type="button"
                      onClick={() => handleForceDelete(item)}
                      className="text-xs font-bold text-uteh-red hover:underline"
                    >
                      Xóa vĩnh viễn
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
