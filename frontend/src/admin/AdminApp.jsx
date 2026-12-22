import { useCallback, useEffect, useRef, useState } from 'react';
import UtehLogo from '../components/common/UtehLogo';
import ConfirmDialog from '../components/common/ConfirmDialog';
import AdminLogin from './AdminLogin';
import {
  adminLogout,
  adminMe,
  createAdminPartner,
  createAdminResource,
  deleteAdminPartner,
  deleteAdminResource,
  deleteContactMessage,
  deletePocRequest,
  getAdminContactMessages,
  getAdminPartners,
  getAdminPocRequests,
  getAdminResources,
  getAdminSettings,
  getAdminStats,
  getCachedAdminStats,
  getCachedAdminUser,
  getStoredToken,
  setStoredToken,
  updateAdminPartner,
  updateAdminResource,
  updateAdminSettings,
  updateContactStatus,
  updatePocStatus,
  uploadAdminImage,
} from '../services/adminService';

const presetCoverImages = [
  { label: 'Báo cáo Y tế', url: '/images/resources/report-healthcare-cyber.svg' },
  { label: 'Công an số', url: '/images/resources/whitepaper-police-digital.svg' },
  { label: 'Hồ sơ ATTT', url: '/images/resources/handbook-security-tiers.svg' },
  { label: 'EMR Bệnh viện', url: '/images/resources/blog-emr-hospital.svg' },
  { label: 'SOC 24/7', url: '/images/resources/webinar-soc-247.svg' },
  { label: 'NMS 12 BV', url: '/images/resources/casestudy-hospital-nms.svg' },
  { label: 'Tường lửa biên', url: '/images/resources/advisory-firewall-patch.svg' },
];

const sectorLabels = {
  police: 'Công an số',
  health: 'Y tế số',
  cyber: 'An ninh mạng',
};

const statusOptions = [
  { value: 'new', label: 'Mới', badge: 'bg-red-100 text-red-700' },
  { value: 'contacted', label: 'Đã liên hệ', badge: 'bg-amber-100 text-amber-800' },
  { value: 'poc_scheduled', label: 'Đã hẹn PoC', badge: 'bg-emerald-100 text-emerald-700' },
];

const contactSubjectLabels = {
  pricing: 'Báo giá giải pháp',
  partnership: 'Hợp tác & Đối tác',
  support: 'Hỗ trợ kỹ thuật',
  other: 'Nội dung khác',
};

const contactStatusOptions = [
  { value: 'new', label: 'Mới', badge: 'bg-red-100 text-red-700' },
  { value: 'read', label: 'Đã đọc', badge: 'bg-amber-100 text-amber-800' },
  { value: 'replied', label: 'Đã phản hồi', badge: 'bg-emerald-100 text-emerald-700' },
];

const categoryLabels = {
  report: 'Báo cáo',
  whitepaper: 'Whitepaper',
  handbook: 'Cẩm nang',
  blog: 'Blog',
  webinar: 'Webinar',
  case_study: 'Case study',
  advisory: 'Cảnh báo',
};

const settingMeta = [
  { key: 'announcement_text', label: 'Thanh thông báo đầu trang' },
  { key: 'client_count_badge', label: 'Dòng số lượng khách hàng (Hero)' },
  { key: 'office_address', label: 'Địa chỉ văn phòng (Footer)' },
  { key: 'hotline', label: 'Hotline liên hệ' },
  { key: 'contact_email', label: 'Email liên hệ' },
  { key: 'intro_video_url', label: 'Link Video giới thiệu (YouTube)' },
];

const emptyResourceForm = {
  id: null,
  category: 'blog',
  title_vi: '',
  title_en: '',
  content_vi: '',
  content_en: '',
  cover_image: '/images/resources/blog-emr-hospital.svg',
  file_url: '#tai-nguyen',
  is_featured: false,
  published_at: new Date().toISOString().slice(0, 10),
};

const emptyPartnerForm = {
  id: null,
  name: '',
  type: 'customer',
  logo_url: '',
  is_active: true,
};

export default function AdminApp({ onBackHome, onAdminAuthenticated, onAdminLogout }) {
  const [user, setUser] = useState(() => (getStoredToken() ? getCachedAdminUser() : null));
  const [checkingAuth, setCheckingAuth] = useState(
    () => Boolean(getStoredToken() && !getCachedAdminUser())
  );
  const [activeTab, setActiveTab] = useState('overview');
  const [toast, setToast] = useState('');

  // Data states
  const [stats, setStats] = useState(() => (getStoredToken() ? getCachedAdminStats() : null));
  const [pocList, setPocList] = useState([]);
  const [pocFilter, setPocFilter] = useState({ status: '', sector: '', q: '' });
  const [contactList, setContactList] = useState([]);
  const [contactFilter, setContactFilter] = useState({ status: '', subject: '', q: '' });
  const [resources, setResources] = useState([]);
  const [resourceForm, setResourceForm] = useState(emptyResourceForm);
  const [showResourceForm, setShowResourceForm] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const [partners, setPartners] = useState([]);
  const [partnerForm, setPartnerForm] = useState(emptyPartnerForm);
  const [showPartnerForm, setShowPartnerForm] = useState(false);

  const [settings, setSettings] = useState({});
  const [savingSettings, setSavingSettings] = useState(false);
  const [confirmState, setConfirmState] = useState(null);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const onAuthRef = useRef(onAdminAuthenticated);
  onAuthRef.current = onAdminAuthenticated;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  useEffect(() => {
    document.title = 'UTEH Admin – Quản trị hệ thống';
    if (!getStoredToken()) {
      setCheckingAuth(false);
      return;
    }

    let cancelled = false;
    Promise.all([
      adminMe()
        .then((res) => {
          if (cancelled) return;
          setUser(res.user);
          onAuthRef.current?.(res.user);
        })
        .catch(() => {
          if (cancelled) return;
          setStoredToken(null);
          setUser(null);
          setStats(null);
        }),
      getAdminStats()
        .then((res) => {
          if (!cancelled && res) setStats(res);
        })
        .catch(() => {}),
    ]).finally(() => {
      if (!cancelled) setCheckingAuth(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const loadOverview = useCallback(async () => {
    const res = await getAdminStats();
    setStats(res);
  }, []);

  const loadPoc = useCallback(async () => {
    const params = {};
    if (pocFilter.status) params.status = pocFilter.status;
    if (pocFilter.sector) params.sector = pocFilter.sector;
    if (pocFilter.q.trim()) params.q = pocFilter.q.trim();
    const res = await getAdminPocRequests(params);
    setPocList(res.data || []);
  }, [pocFilter]);

  const loadContacts = useCallback(async () => {
    const params = {};
    if (contactFilter.status) params.status = contactFilter.status;
    if (contactFilter.subject) params.subject = contactFilter.subject;
    if (contactFilter.q.trim()) params.q = contactFilter.q.trim();
    const res = await getAdminContactMessages(params);
    setContactList(res.data || []);
  }, [contactFilter]);

  const loadResources = useCallback(async () => {
    const res = await getAdminResources();
    setResources(res.data || []);
  }, []);

  const loadPartners = useCallback(async () => {
    const res = await getAdminPartners();
    setPartners(res.data || []);
  }, []);

  const loadSettings = useCallback(async () => {
    const res = await getAdminSettings();
    setSettings(res.data || {});
  }, []);

  const userId = user?.id;
  const didMountOverviewRef = useRef(false);

  useEffect(() => {
    if (!userId) return;
    if (activeTab === 'overview') {
      if (!didMountOverviewRef.current) {
        didMountOverviewRef.current = true;
        return;
      }
      loadOverview();
    }
    if (activeTab === 'poc') loadPoc();
    if (activeTab === 'contacts') loadContacts();
    if (activeTab === 'resources') loadResources();
    if (activeTab === 'partners') loadPartners();
    if (activeTab === 'settings') loadSettings();
  }, [userId, activeTab, loadOverview, loadPoc, loadContacts, loadResources, loadPartners, loadSettings]);

  const handleLogout = async () => {
    await adminLogout();
    localStorage.removeItem('uteh_customer_token');
    setUser(null);
    onAdminLogout?.();
  };

  const handlePocStatusChange = async (id, status) => {
    await updatePocStatus(id, status);
    showToast('Đã cập nhật trạng thái đơn PoC.');
    loadPoc();
    if (stats) loadOverview();
  };

  const handleDeletePoc = (item) => {
    setConfirmState({
      title: 'Xác nhận xóa đơn đăng ký PoC',
      message: 'Đơn đăng ký tư vấn này sẽ bị xóa khỏi hệ thống và không thể khôi phục.',
      itemLabel: `${item.full_name} (${item.email})`,
      onConfirm: async () => {
        await deletePocRequest(item.id);
        showToast('Đã xóa đơn PoC.');
        await loadPoc();
      },
    });
  };

  const handleContactStatusChange = async (id, status) => {
    await updateContactStatus(id, status);
    showToast('Đã cập nhật trạng thái tin nhắn liên hệ.');
    loadContacts();
    if (stats) loadOverview();
  };

  const handleDeleteContact = (item) => {
    setConfirmState({
      title: 'Xác nhận xóa tin nhắn liên hệ',
      message: 'Tin nhắn liên hệ này sẽ bị xóa vĩnh viễn và không thể khôi phục.',
      itemLabel: `${item.full_name} (${item.email})`,
      onConfirm: async () => {
        await deleteContactMessage(item.id);
        showToast('Đã xóa tin nhắn liên hệ.');
        await loadContacts();
      },
    });
  };

  const handleSaveResource = async (e) => {
    e.preventDefault();
    const payload = {
      category: resourceForm.category,
      title_vi: resourceForm.title_vi,
      title_en: resourceForm.title_en || null,
      content_vi: resourceForm.content_vi || null,
      content_en: resourceForm.content_en || null,
      cover_image: resourceForm.cover_image || null,
      file_url: resourceForm.file_url || null,
      is_featured: Boolean(resourceForm.is_featured),
      published_at: resourceForm.published_at || null,
    };
    if (resourceForm.id) {
      await updateAdminResource(resourceForm.id, payload);
      showToast('Đã cập nhật tài nguyên.');
    } else {
      await createAdminResource(payload);
      showToast('Đã thêm tài nguyên mới.');
    }
    setShowResourceForm(false);
    setResourceForm(emptyResourceForm);
    loadResources();
  };

  const handleDeleteResource = (item) => {
    setConfirmState({
      title: 'Xác nhận xóa tài nguyên',
      message: 'Bài viết / tài liệu này sẽ bị gỡ khỏi trang chủ và không thể khôi phục.',
      itemLabel: item.title_vi,
      onConfirm: async () => {
        await deleteAdminResource(item.id);
        showToast('Đã xóa tài nguyên.');
        await loadResources();
      },
    });
  };

  const handleCoverFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setUploadingImage(true);
    try {
      const res = await uploadAdminImage(file);
      setResourceForm((prev) => ({ ...prev, cover_image: res.url }));
      showToast('Đã tải ảnh bìa lên thành công.');
    } catch (err) {
      setUploadError(
        err.response?.data?.errors?.image?.[0] ||
          err.response?.data?.message ||
          'Tải ảnh thất bại. Kiểm tra định dạng (JPG/PNG/WEBP/SVG) và dung lượng <= 5MB.'
      );
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleSavePartner = async (e) => {
    e.preventDefault();
    const payload = {
      name: partnerForm.name,
      type: partnerForm.type,
      logo_url: partnerForm.logo_url || null,
      is_active: Boolean(partnerForm.is_active),
    };
    if (partnerForm.id) {
      await updateAdminPartner(partnerForm.id, payload);
      showToast('Đã cập nhật đối tác.');
    } else {
      await createAdminPartner(payload);
      showToast('Đã thêm khách hàng / đối tác mới.');
    }
    setShowPartnerForm(false);
    setPartnerForm(emptyPartnerForm);
    loadPartners();
  };

  const handleDeletePartner = (item) => {
    setConfirmState({
      title: 'Xác nhận xóa khách hàng / đối tác',
      message: 'Đơn vị này sẽ bị xóa khỏi danh sách và các mục còn lại sẽ tự động đánh lại thứ tự.',
      itemLabel: item.name,
      onConfirm: async () => {
        await deleteAdminPartner(item.id);
        showToast('Đã xóa đối tác.');
        await loadPartners();
      },
    });
  };

  const executeConfirm = async () => {
    if (!confirmState?.onConfirm) return;
    setConfirmLoading(true);
    try {
      await confirmState.onConfirm();
      setConfirmState(null);
    } finally {
      setConfirmLoading(false);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await updateAdminSettings(settings);
      showToast('Đã lưu cấu hình trang chủ thành công!');
    } finally {
      setSavingSettings(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-uteh-dark text-sm text-zinc-400">
        Đang kiểm tra phiên đăng nhập...
      </div>
    );
  }

  if (!user) {
    return (
      <AdminLogin
        onSuccess={(u) => {
          setUser(u);
          onAdminAuthenticated?.(u);
        }}
        onBackHome={onBackHome}
      />
    );
  }

  const navTabs = [
    { id: 'overview', label: 'Tổng quan' },
    { id: 'poc', label: 'Đơn tư vấn & PoC' },
    { id: 'contacts', label: 'Tin nhắn liên hệ' },
    { id: 'resources', label: 'Tài nguyên & Tin tức' },
    { id: 'partners', label: 'Khách hàng & Đối tác' },
    { id: 'settings', label: 'Cấu hình trang' },
  ];

  const totalBySector =
    (stats?.by_sector?.police || 0) +
    (stats?.by_sector?.health || 0) +
    (stats?.by_sector?.cyber || 0);

  return (
    <div className="flex min-h-screen flex-col bg-uteh-lightGray text-uteh-dark lg:flex-row">
      {/* Sidebar */}
      <aside className="flex w-full flex-col justify-between bg-uteh-dark p-6 text-white lg:w-64 lg:shrink-0">
        <div>
          <div className="mb-8 flex items-center justify-between">
            <UtehLogo dark />
          </div>

          <nav className="flex flex-row gap-1.5 overflow-x-auto lg:flex-col">
            {navTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition ${
                    active
                      ? 'bg-uteh-red text-white'
                      : 'text-zinc-300 hover:bg-uteh-darkCard hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-[#2A2A2E] pt-5 text-xs">
          <div className="text-zinc-400">
            Đăng nhập: <strong className="text-white">{user.email}</strong>
          </div>
          <button
            type="button"
            onClick={onBackHome}
            className="rounded-lg border border-[#3F3F46] px-3 py-2 text-left font-semibold text-zinc-200 hover:bg-uteh-darkCard"
          >
            ← Xem trang chủ
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-[#26262A] px-3 py-2 text-left font-semibold text-uteh-redLight hover:bg-[#323238]"
          >
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10">
        {toast && (
          <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
            {toast}
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-extrabold">Tổng quan hệ thống UTEH</h1>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-uteh-border bg-white p-5">
                <span className="text-xs font-bold uppercase text-uteh-muted">Tổng đơn PoC</span>
                <div className="mt-2 text-3xl font-extrabold text-uteh-dark">
                  {stats?.total_poc ?? 0}
                </div>
              </div>
              <div className="rounded-2xl border border-uteh-border bg-white p-5">
                <span className="text-xs font-bold uppercase text-uteh-red">Đơn mới chưa xử lý</span>
                <div className="mt-2 text-3xl font-extrabold text-uteh-red">
                  {stats?.new_poc ?? 0}
                </div>
              </div>
              <div className="rounded-2xl border border-uteh-border bg-white p-5">
                <span className="text-xs font-bold uppercase text-uteh-muted">Tài nguyên & Tin tức</span>
                <div className="mt-2 text-3xl font-extrabold text-uteh-dark">
                  {stats?.total_resources ?? 0}
                </div>
              </div>
              <div className="rounded-2xl border border-uteh-border bg-white p-5">
                <span className="text-xs font-bold uppercase text-uteh-muted">Khách hàng & Đối tác</span>
                <div className="mt-2 text-3xl font-extrabold text-uteh-dark">
                  {stats?.total_partners ?? 0}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-uteh-border bg-white p-6">
                <h2 className="mb-4 text-base font-bold">Phân bổ đơn PoC theo lĩnh vực</h2>
                <div className="flex flex-col gap-4">
                  {['police', 'health', 'cyber'].map((sec) => {
                    const count = stats?.by_sector?.[sec] || 0;
                    const pct = totalBySector > 0 ? Math.round((count / totalBySector) * 100) : 0;
                    return (
                      <div key={sec}>
                        <div className="mb-1 flex justify-between text-sm font-semibold">
                          <span>{sectorLabels[sec]}</span>
                          <span>
                            {count} đơn ({pct}%)
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-uteh-lightGray">
                          <div
                            className="h-full rounded-full bg-uteh-red"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-uteh-border bg-white p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-base font-bold">Đơn đăng ký PoC gần nhất</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('poc')}
                    className="text-xs font-bold text-uteh-red hover:underline"
                  >
                    Xem tất cả →
                  </button>
                </div>
                {stats?.recent_poc?.length ? (
                  <ul className="divide-y divide-uteh-border">
                    {stats.recent_poc.map((item) => (
                      <li key={item.id} className="flex items-center justify-between py-2.5 text-sm">
                        <div>
                          <div className="font-semibold">{item.full_name}</div>
                          <div className="text-xs text-uteh-muted">
                            {item.organization} · {sectorLabels[item.sector] || item.sector}
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            statusOptions.find((s) => s.value === item.status)?.badge || ''
                          }`}
                        >
                          {statusOptions.find((s) => s.value === item.status)?.label || item.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-uteh-muted">Chưa có đơn đăng ký PoC nào.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: POC REQUESTS */}
        {activeTab === 'poc' && (
          <div className="flex flex-col gap-5">
            <h1 className="text-2xl font-extrabold">Quản lý Đơn tư vấn &amp; PoC</h1>

            <div className="flex flex-wrap gap-3 rounded-2xl border border-uteh-border bg-white p-4">
              <input
                type="search"
                placeholder="Tìm theo họ tên, đơn vị, email..."
                value={pocFilter.q}
                onChange={(e) => setPocFilter((p) => ({ ...p, q: e.target.value }))}
                className="h-10 min-w-[220px] flex-1 rounded-xl border border-uteh-border px-3 text-sm outline-none focus:border-uteh-red"
              />
              <select
                value={pocFilter.sector}
                onChange={(e) => setPocFilter((p) => ({ ...p, sector: e.target.value }))}
                className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-sm"
              >
                <option value="">Tất cả lĩnh vực</option>
                <option value="police">Công an số</option>
                <option value="health">Y tế số</option>
                <option value="cyber">An ninh mạng</option>
              </select>
              <select
                value={pocFilter.status}
                onChange={(e) => setPocFilter((p) => ({ ...p, status: e.target.value }))}
                className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-sm"
              >
                <option value="">Tất cả trạng thái</option>
                {statusOptions.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
                  <tr>
                    <th className="px-4 py-3">Khách hàng</th>
                    <th className="px-4 py-3">Đơn vị</th>
                    <th className="px-4 py-3">Lĩnh vực</th>
                    <th className="px-4 py-3">Trạng thái</th>
                    <th className="px-4 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-uteh-border">
                  {pocList.map((item) => (
                    <tr key={item.id} className="hover:bg-zinc-50">
                      <td className="px-4 py-3">
                        <div className="font-semibold">{item.full_name}</div>
                        <div className="text-xs text-uteh-muted">{item.email}</div>
                      </td>
                      <td className="px-4 py-3">{item.organization}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-uteh-lightGray px-2.5 py-1 text-xs font-semibold">
                          {sectorLabels[item.sector] || item.sector}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={item.status}
                          onChange={(e) => handlePocStatusChange(item.id, e.target.value)}
                          className="rounded-lg border border-uteh-border bg-white px-2.5 py-1.5 text-xs font-semibold outline-none focus:border-uteh-red"
                        >
                          {statusOptions.map((s) => (
                            <option key={s.value} value={s.value}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeletePoc(item)}
                          className="text-xs font-bold text-uteh-red hover:underline"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                  {pocList.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-4 py-8 text-center text-uteh-muted">
                        Không có đơn đăng ký PoC nào khớp bộ lọc.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2B: CONTACT MESSAGES */}
        {activeTab === 'contacts' && (
          <div className="flex flex-col gap-5">
            <h1 className="text-2xl font-extrabold">Quản lý Tin nhắn liên hệ (/lien-he)</h1>

            <div className="flex flex-wrap gap-3 rounded-2xl border border-uteh-border bg-white p-4">
              <input
                type="search"
                placeholder="Tìm theo họ tên, email, SĐT, nội dung..."
                value={contactFilter.q}
                onChange={(e) => setContactFilter((p) => ({ ...p, q: e.target.value }))}
                className="h-10 min-w-[220px] flex-1 rounded-xl border border-uteh-border px-3 text-sm outline-none focus:border-uteh-red"
              />
              <select
                value={contactFilter.subject}
                onChange={(e) => setContactFilter((p) => ({ ...p, subject: e.target.value }))}
                className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-sm"
              >
                <option value="">Tất cả chủ đề</option>
                {Object.entries(contactSubjectLabels).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
              <select
                value={contactFilter.status}
                onChange={(e) => setContactFilter((p) => ({ ...p, status: e.target.value }))}
                className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-sm"
              >
                <option value="">Tất cả trạng thái</option>
                {contactStatusOptions.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
                  <tr>
                    <th className="px-4 py-3">Người gửi</th>
                    <th className="px-4 py-3">Chủ đề</th>
                    <th className="px-4 py-3">Nội dung</th>
                    <th className="px-4 py-3">Trạng thái</th>
                    <th className="px-4 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-uteh-border">
                  {contactList.map((item) => (
                    <tr key={item.id} className="align-top hover:bg-zinc-50">
                      <td className="px-4 py-3">
                        <div className="font-semibold">{item.full_name}</div>
                        <div className="text-xs text-uteh-muted">{item.email}</div>
                        {item.phone && (
                          <div className="text-xs text-uteh-muted">SĐT: {item.phone}</div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-uteh-lightGray px-2.5 py-1 text-xs font-semibold">
                          {contactSubjectLabels[item.subject] || item.subject}
                        </span>
                      </td>
                      <td className="max-w-[340px] whitespace-pre-line px-4 py-3 text-xs leading-relaxed text-zinc-700">
                        {item.message}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={item.status}
                          onChange={(e) => handleContactStatusChange(item.id, e.target.value)}
                          className="rounded-lg border border-uteh-border bg-white px-2.5 py-1.5 text-xs font-semibold outline-none focus:border-uteh-red"
                        >
                          {contactStatusOptions.map((s) => (
                            <option key={s.value} value={s.value}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteContact(item)}
                          className="text-xs font-bold text-uteh-red hover:underline"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                  {contactList.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-4 py-8 text-center text-uteh-muted">
                        Chưa có tin nhắn liên hệ nào.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: RESOURCES */}
        {activeTab === 'resources' && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-2xl font-extrabold">Quản lý Tài nguyên &amp; Tin tức</h1>
              <button
                type="button"
                onClick={() => {
                  setResourceForm(emptyResourceForm);
                  setShowResourceForm(true);
                }}
                className="rounded-full bg-uteh-red px-5 py-2.5 text-sm font-bold text-white hover:bg-[#b8141a]"
              >
                + Thêm tài nguyên
              </button>
            </div>

            {showResourceForm && (
              <form
                onSubmit={handleSaveResource}
                className="grid grid-cols-1 gap-4 rounded-2xl border border-uteh-border bg-white p-6 md:grid-cols-2"
              >
                <div className="md:col-span-2 text-base font-bold">
                  {resourceForm.id ? 'Chỉnh sửa tài nguyên' : 'Thêm tài nguyên mới'}
                </div>
                <label className="flex flex-col gap-1 text-xs font-semibold">
                  Danh mục
                  <select
                    value={resourceForm.category}
                    onChange={(e) => setResourceForm((p) => ({ ...p, category: e.target.value }))}
                    className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-sm font-normal"
                  >
                    {Object.entries(categoryLabels).map(([val, lbl]) => (
                      <option key={val} value={val}>
                        {lbl}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1 text-xs font-semibold">
                  Ngày phát hành
                  <input
                    type="date"
                    value={resourceForm.published_at || ''}
                    onChange={(e) =>
                      setResourceForm((p) => ({ ...p, published_at: e.target.value }))
                    }
                    className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
                  Tiêu đề tiếng Việt *
                  <input
                    type="text"
                    required
                    value={resourceForm.title_vi}
                    onChange={(e) => setResourceForm((p) => ({ ...p, title_vi: e.target.value }))}
                    className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
                  Tiêu đề tiếng Anh
                  <input
                    type="text"
                    value={resourceForm.title_en || ''}
                    onChange={(e) => setResourceForm((p) => ({ ...p, title_en: e.target.value }))}
                    className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
                  Nội dung bài viết / tài liệu (Tiếng Việt)
                  <textarea
                    rows={4}
                    placeholder="Nhập nội dung chi tiết bài viết (mỗi dòng sẽ tự xuống hàng khi hiển thị)..."
                    value={resourceForm.content_vi || ''}
                    onChange={(e) => setResourceForm((p) => ({ ...p, content_vi: e.target.value }))}
                    className="rounded-xl border border-uteh-border p-3 text-sm font-normal outline-none focus:border-uteh-red"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs font-semibold md:col-span-2">
                  Nội dung bài viết / tài liệu (Tiếng Anh - tùy chọn)
                  <textarea
                    rows={3}
                    placeholder="Optional English content..."
                    value={resourceForm.content_en || ''}
                    onChange={(e) => setResourceForm((p) => ({ ...p, content_en: e.target.value }))}
                    className="rounded-xl border border-uteh-border p-3 text-sm font-normal outline-none focus:border-uteh-red"
                  />
                </label>
                <div className="flex flex-col gap-3 md:col-span-2">
                  <span className="text-xs font-semibold">Ảnh bìa tài nguyên</span>

                  <div className="grid grid-cols-1 gap-4 rounded-xl border border-uteh-border bg-uteh-lightGray/50 p-4 sm:grid-cols-12">
                    {/* Live Preview */}
                    <div className="sm:col-span-4">
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-uteh-border bg-white">
                        {resourceForm.cover_image ? (
                          <img
                            src={resourceForm.cover_image}
                            alt="Xem trước ảnh bìa"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-uteh-muted">
                            Chưa chọn ảnh
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Upload + Preset Picker */}
                    <div className="flex flex-col gap-3 sm:col-span-8">
                      <div className="flex flex-wrap items-center gap-3">
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-uteh-dark px-4 py-2 text-xs font-bold text-white transition hover:bg-uteh-red">
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            aria-hidden="true"
                          >
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" y1="3" x2="12" y2="15" />
                          </svg>
                          <span>
                            {uploadingImage ? 'Đang tải ảnh lên...' : 'Chọn ảnh từ máy tính'}
                          </span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                            onChange={handleCoverFileChange}
                            disabled={uploadingImage}
                            className="hidden"
                          />
                        </label>
                        <span className="text-[11px] text-uteh-muted">
                          Hỗ trợ JPG, PNG, WEBP, SVG (tối đa 5MB)
                        </span>
                      </div>

                      {uploadError && (
                        <div className="text-xs font-medium text-uteh-red">{uploadError}</div>
                      )}

                      <div>
                        <div className="mb-1.5 text-[11px] font-semibold text-uteh-muted">
                          Hoặc chọn nhanh ảnh minh họa có sẵn:
                        </div>
                        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                          {presetCoverImages.map((preset) => {
                            const selected = resourceForm.cover_image === preset.url;
                            return (
                              <button
                                key={preset.url}
                                type="button"
                                title={preset.label}
                                onClick={() => {
                                  setUploadError('');
                                  setResourceForm((p) => ({ ...p, cover_image: preset.url }));
                                }}
                                className={`overflow-hidden rounded-lg border-2 transition ${
                                  selected
                                    ? 'border-uteh-red ring-2 ring-uteh-red/30'
                                    : 'border-transparent hover:border-uteh-dark/40'
                                }`}
                              >
                                <img
                                  src={preset.url}
                                  alt={preset.label}
                                  className="aspect-[16/10] w-full object-cover"
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <input
                        type="text"
                        placeholder="Hoặc dán URL ảnh trực tiếp..."
                        value={resourceForm.cover_image || ''}
                        onChange={(e) =>
                          setResourceForm((p) => ({ ...p, cover_image: e.target.value }))
                        }
                        className="h-9 rounded-lg border border-uteh-border bg-white px-3 text-xs text-uteh-muted outline-none focus:border-uteh-red focus:text-uteh-dark"
                      />
                    </div>
                  </div>
                </div>

                <label className="flex items-center gap-2 pb-1 text-sm font-semibold md:col-span-2">
                  <input
                    type="checkbox"
                    checked={Boolean(resourceForm.is_featured)}
                    onChange={(e) =>
                      setResourceForm((p) => ({ ...p, is_featured: e.target.checked }))
                    }
                    className="h-4 w-4 accent-uteh-red"
                  />
                  Hiển thị ở khối Tài nguyên nổi bật (dưới Hero)
                </label>
                <div className="flex justify-end gap-2 md:col-span-2">
                  <button
                    type="button"
                    onClick={() => setShowResourceForm(false)}
                    className="rounded-full border border-uteh-border px-4 py-2 text-sm font-semibold"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-uteh-red px-5 py-2 text-sm font-bold text-white"
                  >
                    Lưu tài nguyên
                  </button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
                  <tr>
                    <th className="px-4 py-3">Danh mục</th>
                    <th className="px-4 py-3">Tiêu đề</th>
                    <th className="px-4 py-3">Nổi bật</th>
                    <th className="px-4 py-3">Ngày đăng</th>
                    <th className="px-4 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-uteh-border">
                  {resources.map((r) => (
                    <tr key={r.id} className="hover:bg-zinc-50">
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-uteh-red">
                          {categoryLabels[r.category] || r.category}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold">{r.title_vi}</div>
                        {r.title_en && <div className="text-xs text-uteh-muted">{r.title_en}</div>}
                      </td>
                      <td className="px-4 py-3">{r.is_featured ? '★ Nổi bật' : '—'}</td>
                      <td className="px-4 py-3 text-xs text-uteh-muted">{r.published_at || '—'}</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setResourceForm(r);
                            setShowResourceForm(true);
                          }}
                          className="mr-3 text-xs font-bold text-uteh-dark hover:text-uteh-red"
                        >
                          Sửa
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteResource(r)}
                          className="text-xs font-bold text-uteh-red hover:underline"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: PARTNERS */}
        {activeTab === 'partners' && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-2xl font-extrabold">Quản lý Khách hàng &amp; Đối tác</h1>
              <button
                type="button"
                onClick={() => {
                  setPartnerForm(emptyPartnerForm);
                  setShowPartnerForm(true);
                }}
                className="rounded-full bg-uteh-red px-5 py-2.5 text-sm font-bold text-white hover:bg-[#b8141a]"
              >
                + Thêm đối tác
              </button>
            </div>

            {showPartnerForm && (
              <form
                onSubmit={handleSavePartner}
                className="grid grid-cols-1 gap-4 rounded-2xl border border-uteh-border bg-white p-6 md:grid-cols-2"
              >
                <div className="md:col-span-2 text-base font-bold">
                  {partnerForm.id ? 'Chỉnh sửa đối tác' : 'Thêm khách hàng / đối tác mới'}
                </div>
                <label className="flex flex-col gap-1 text-xs font-semibold">
                  Tên tổ chức / doanh nghiệp *
                  <input
                    type="text"
                    required
                    value={partnerForm.name}
                    onChange={(e) => setPartnerForm((p) => ({ ...p, name: e.target.value }))}
                    className="h-10 rounded-xl border border-uteh-border px-3 text-sm font-normal"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs font-semibold">
                  Phân loại
                  <select
                    value={partnerForm.type}
                    onChange={(e) => setPartnerForm((p) => ({ ...p, type: e.target.value }))}
                    className="h-10 rounded-xl border border-uteh-border bg-white px-3 text-sm font-normal"
                  >
                    <option value="customer">Khách hàng</option>
                    <option value="partner">Đối tác công nghệ</option>
                  </select>
                </label>
                <label className="flex items-center gap-2 pb-1 text-sm font-semibold md:col-span-2">
                  <input
                    type="checkbox"
                    checked={Boolean(partnerForm.is_active)}
                    onChange={(e) => setPartnerForm((p) => ({ ...p, is_active: e.target.checked }))}
                    className="h-4 w-4 accent-uteh-red"
                  />
                  Hiển thị trên trang chủ
                </label>
                <div className="flex justify-end gap-2 md:col-span-2">
                  <button
                    type="button"
                    onClick={() => setShowPartnerForm(false)}
                    className="rounded-full border border-uteh-border px-4 py-2 text-sm font-semibold"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-uteh-red px-5 py-2 text-sm font-bold text-white"
                  >
                    Lưu đối tác
                  </button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto rounded-2xl border border-uteh-border bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-uteh-border bg-uteh-lightGray text-xs uppercase text-uteh-muted">
                  <tr>
                    <th className="px-4 py-3">Thứ tự</th>
                    <th className="px-4 py-3">Tên đơn vị</th>
                    <th className="px-4 py-3">Loại</th>
                    <th className="px-4 py-3">Hiển thị</th>
                    <th className="px-4 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-uteh-border">
                  {partners.map((p) => (
                    <tr key={p.id} className="hover:bg-zinc-50">
                      <td className="px-4 py-3 text-xs text-uteh-muted">#{p.sort_order}</td>
                      <td className="px-4 py-3 font-semibold">{p.name}</td>
                      <td className="px-4 py-3">
                        {p.type === 'customer' ? 'Khách hàng' : 'Đối tác'}
                      </td>
                      <td className="px-4 py-3">{p.is_active ? 'Đang bật' : 'Đang ẩn'}</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setPartnerForm(p);
                            setShowPartnerForm(true);
                          }}
                          className="mr-3 text-xs font-bold text-uteh-dark hover:text-uteh-red"
                        >
                          Sửa
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePartner(p)}
                          className="text-xs font-bold text-uteh-red hover:underline"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: SITE SETTINGS */}
        {activeTab === 'settings' && (
          <div className="flex flex-col gap-5">
            <h1 className="text-2xl font-extrabold">Cấu hình thông tin trang chủ</h1>

            <form
              onSubmit={handleSaveSettings}
              className="flex max-w-2xl flex-col gap-4 rounded-2xl border border-uteh-border bg-white p-6"
            >
              {settingMeta.map((item) => (
                <label key={item.key} className="flex flex-col gap-1.5 text-xs font-semibold">
                  {item.label}
                  <input
                    type="text"
                    value={settings[item.key] || ''}
                    onChange={(e) =>
                      setSettings((prev) => ({ ...prev, [item.key]: e.target.value }))
                    }
                    className="h-11 rounded-xl border border-uteh-border px-3.5 text-sm font-normal outline-none focus:border-uteh-red"
                  />
                </label>
              ))}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="rounded-full bg-uteh-red px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#b8141a] disabled:opacity-60"
                >
                  {savingSettings ? 'Đang lưu...' : 'Lưu cấu hình trang'}
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      <ConfirmDialog
        isOpen={Boolean(confirmState)}
        title={confirmState?.title}
        message={confirmState?.message}
        itemLabel={confirmState?.itemLabel}
        loading={confirmLoading}
        onConfirm={executeConfirm}
        onCancel={() => setConfirmState(null)}
      />
    </div>
  );
}
