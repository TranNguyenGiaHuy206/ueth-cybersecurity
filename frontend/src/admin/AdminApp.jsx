import { useCallback, useEffect, useRef, useState } from 'react';
import UtehLogo from '../components/common/UtehLogo';
import ConfirmDialog from '../components/common/ConfirmDialog';
import AdminLogin from './AdminLogin';
import AuditLogTab from './AuditLogTab';
import FaqsTab from './FaqsTab';
import FooterManagerTab from './FooterManagerTab';
import InfrastructureTab from './InfrastructureTab';
import LayoutManagerTab from './LayoutManagerTab';
import OverviewCharts from './OverviewCharts';
import RbacUsersTab from './RbacUsersTab';
import TestimonialsTab from './TestimonialsTab';
import TrashTab from './TrashTab';
import UseCasesTab from './UseCasesTab';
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
  replyContactMessage,
  setStoredToken,
  updateAdminPartner,
  updateAdminResource,
  updateAdminSettings,
  updateContactStatus,
  updatePocRequest,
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
  enterprise: 'Doanh nghiệp',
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
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('uteh_admin_dark') === '1'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chartDays, setChartDays] = useState(14);
  const [openGroups, setOpenGroups] = useState({
    leads: true,
    content: true,
    system: true,
  });
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('uteh_admin_dark', darkMode ? '1' : '0');
  }, [darkMode]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  // Data states
  const [stats, setStats] = useState(() => (getStoredToken() ? getCachedAdminStats() : null));
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState('');
  const skipInitialOverviewRef = useRef(false);
  const [pocList, setPocList] = useState([]);
  const [pocFilter, setPocFilter] = useState({ status: '', sector: '', q: '' });
  const [pocNoteTarget, setPocNoteTarget] = useState(null);
  const [pocNoteForm, setPocNoteForm] = useState({
    status: 'new',
    assigned_to: '',
    scheduled_at: '',
    consultation_note: '',
  });
  const [pocNoteSaving, setPocNoteSaving] = useState(false);
  const [contactList, setContactList] = useState([]);
  const [contactFilter, setContactFilter] = useState({ status: '', subject: '', q: '' });
  const [replyTarget, setReplyTarget] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [replySending, setReplySending] = useState(false);
  const [replyError, setReplyError] = useState('');
  const [resources, setResources] = useState([]);
  const [resourceForm, setResourceForm] = useState(emptyResourceForm);
  const [showResourceForm, setShowResourceForm] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const [partners, setPartners] = useState([]);
  const [partnerForm, setPartnerForm] = useState(emptyPartnerForm);
  const [showPartnerForm, setShowPartnerForm] = useState(false);
  const [uploadingPartnerLogo, setUploadingPartnerLogo] = useState(false);
  const [partnerLogoError, setPartnerLogoError] = useState('');

  const [settings, setSettings] = useState({});
  const [savingSettings, setSavingSettings] = useState(false);
  const [confirmState, setConfirmState] = useState(null);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const onAuthRef = useRef(onAdminAuthenticated);
  onAuthRef.current = onAdminAuthenticated;

  const showToast = (msg, type = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message: msg, type });
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    document.title = 'UTEH Admin – Quản trị hệ thống';
    if (!getStoredToken()) {
      setCheckingAuth(false);
      return;
    }

    let cancelled = false;
    skipInitialOverviewRef.current = true;
    setStatsLoading(true);
    setStatsError('');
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
        .catch(() => {
          if (!cancelled) setStatsError('Không tải được số liệu tổng quan.');
        }),
    ]).finally(() => {
      if (!cancelled) {
        setCheckingAuth(false);
        setStatsLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const loadOverview = useCallback(async (daysOverride) => {
    const targetDays = typeof daysOverride === 'number' ? daysOverride : chartDays;
    setStatsLoading(true);
    setStatsError('');
    try {
      const res = await getAdminStats(targetDays);
      setStats(res);
    } catch {
      setStatsError('Không tải được số liệu tổng quan.');
    } finally {
      setStatsLoading(false);
    }
  }, [chartDays]);

  const handleChartDaysChange = (nextDays) => {
    setChartDays(nextDays);
    loadOverview(nextDays);
  };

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

  useEffect(() => {
    if (!userId) return;
    if (activeTab === 'overview') {
      if (skipInitialOverviewRef.current) {
        skipInitialOverviewRef.current = false;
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
    skipInitialOverviewRef.current = false;
    setStats(null);
    setStatsError('');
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

  const handleOpenPocNote = (item) => {
    setPocNoteTarget(item);
    setPocNoteForm({
      status: item.status || 'new',
      assigned_to: item.assigned_to || '',
      scheduled_at: item.scheduled_at ? String(item.scheduled_at).slice(0, 16) : '',
      consultation_note: item.consultation_note || '',
    });
  };

  const handleSavePocNote = async (e) => {
    e.preventDefault();
    if (!pocNoteTarget) return;
    setPocNoteSaving(true);
    try {
      await updatePocRequest(pocNoteTarget.id, {
        status: pocNoteForm.status,
        assigned_to: pocNoteForm.assigned_to.trim() || null,
        scheduled_at: pocNoteForm.scheduled_at || null,
        consultation_note: pocNoteForm.consultation_note.trim() || null,
      });
      showToast('Đã lưu ghi chú tư vấn & lịch hẹn.');
      setPocNoteTarget(null);
      await loadPoc();
      if (stats) loadOverview();
    } finally {
      setPocNoteSaving(false);
    }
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

  const handleOpenReply = (item) => {
    setReplyTarget(item);
    setReplyText('');
    setReplyError('');
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyTarget) return;
    if (replyText.trim().length < 5) {
      setReplyError('Vui lòng nhập nội dung phản hồi ít nhất 5 ký tự.');
      return;
    }
    setReplySending(true);
    setReplyError('');
    try {
      const res = await replyContactMessage(replyTarget.id, replyText.trim());
      showToast(res.message || 'Đã gửi phản hồi qua email.');
      setReplyTarget(null);
      setReplyText('');
      await loadContacts();
      if (stats) loadOverview();
    } catch (err) {
      setReplyError(
        err.response?.data?.errors?.reply_message?.[0] ||
          err.response?.data?.message ||
          'Gửi email phản hồi thất bại. Kiểm tra cấu hình Mailtrap/SMTP.'
      );
    } finally {
      setReplySending(false);
    }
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

  const handlePartnerLogoFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPartnerLogoError('');
    setUploadingPartnerLogo(true);
    try {
      const res = await uploadAdminImage(file);
      setPartnerForm((prev) => ({ ...prev, logo_url: res.url }));
      showToast('Đã tải logo đối tác lên thành công.');
    } catch (err) {
      setPartnerLogoError(
        err.response?.data?.errors?.image?.[0] ||
          err.response?.data?.message ||
          'Tải logo thất bại. Hỗ trợ JPG, PNG, WEBP, SVG (tối đa 5MB).'
      );
    } finally {
      setUploadingPartnerLogo(false);
      e.target.value = '';
    }
  };

  const handleTogglePartnerActive = async (partner) => {
    const nextValue = !partner.is_active;
    setPartners((prev) =>
      prev.map((row) =>
        row.id === partner.id ? { ...row, is_active: nextValue } : row
      )
    );
    try {
      await updateAdminPartner(partner.id, {
        name: partner.name,
        type: partner.type,
        logo_url: partner.logo_url || null,
        is_active: nextValue,
      });
      showToast(
        nextValue
          ? `Đã hiển thị “${partner.name}” trên trang chủ.`
          : `Đã ẩn “${partner.name}” khỏi trang chủ.`
      );
    } catch {
      setPartners((prev) =>
        prev.map((row) =>
          row.id === partner.id ? { ...row, is_active: partner.is_active } : row
        )
      );
      showToast('Không thể cập nhật trạng thái hiển thị.', 'error');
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
      showToast('Đã cập nhật khách hàng / đối tác.');
    } else {
      await createAdminPartner(payload);
      showToast('Đã thêm khách hàng / đối tác mới.');
    }
    setShowPartnerForm(false);
    setPartnerForm(emptyPartnerForm);
    setPartnerLogoError('');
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

  const roleLabels = {
    admin: 'Super Admin',
    editor: 'Biên tập viên',
    support: 'CSKH / Tư vấn',
  };

  const defaultPermissionsByRole = {
    admin: ['overview', 'poc', 'contacts', 'resources', 'use_cases', 'partners', 'testimonials', 'faqs', 'layout', 'footer', 'rbac', 'settings', 'audit_logs', 'trash', 'infrastructure'],
    editor: ['overview', 'resources', 'use_cases', 'partners', 'testimonials', 'faqs', 'layout', 'footer'],
    support: ['overview', 'poc', 'contacts'],
  };

  const allowedPermissions =
    Array.isArray(user.permissions) && user.permissions.length > 0
      ? user.permissions
      : defaultPermissionsByRole[user.role] || ['overview'];

  const navGroups = [
    {
      id: 'leads',
      label: 'Khách hàng & Tư vấn',
      items: [
        { id: 'poc', label: 'Đơn tư vấn & PoC' },
        { id: 'contacts', label: 'Tin nhắn liên hệ' },
      ].filter((item) => allowedPermissions.includes(item.id)),
    },
    {
      id: 'content',
      label: 'Nội dung Website',
      items: [
        { id: 'resources', label: 'Tài nguyên & Tin tức' },
        { id: 'use_cases', label: 'Ca ứng dụng thực tế' },
        { id: 'partners', label: 'Khách hàng & Đối tác' },
        { id: 'testimonials', label: 'Phản hồi khách hàng' },
        { id: 'faqs', label: 'Câu hỏi thường gặp (FAQ)' },
        { id: 'layout', label: 'Bố cục trang chủ' },
        { id: 'footer', label: 'Menu Chân trang (Footer)' },
      ].filter((item) => allowedPermissions.includes(item.id)),
    },
    {
      id: 'system',
      label: 'Hệ thống',
      items: [
        { id: 'rbac', label: 'Vai trò & Phân quyền' },
        { id: 'audit_logs', label: 'Nhật ký hoạt động' },
        { id: 'trash', label: 'Thùng rác' },
        { id: 'infrastructure', label: 'Hạ tầng & Sao lưu' },
        { id: 'settings', label: 'Cấu hình trang' },
      ].filter((item) => allowedPermissions.includes(item.id)),
    },
  ].filter((g) => g.items.length > 0);

  const flatTabs = [
    ...(allowedPermissions.includes('overview') ? [{ id: 'overview', label: 'Tổng quan' }] : []),
    ...navGroups.flatMap((g) => g.items),
  ];

  const toggleGroup = (groupId) => {
    setOpenGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const totalBySector =
    (stats?.by_sector?.police || 0) +
    (stats?.by_sector?.health || 0) +
    (stats?.by_sector?.cyber || 0) +
    (stats?.by_sector?.enterprise || 0);

  return (
    <div
      className={`uteh-admin-root flex min-h-screen flex-col lg:flex-row ${
        darkMode ? 'uteh-admin-dark bg-[#0B0D14] text-zinc-100' : 'bg-uteh-lightGray text-uteh-dark'
      }`}
    >
      {/* Sidebar (compact 60px top bar + overlay drawer on mobile, sticky left rail on desktop) */}
      <aside className="sticky top-0 z-40 flex h-[60px] w-full flex-col justify-between border-b border-white/10 bg-uteh-dark px-4 text-white lg:h-screen lg:w-64 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:border-white/10 lg:p-5">
        <div className="flex h-full flex-col justify-center lg:block lg:h-auto">
          <div className="flex items-center justify-between gap-2 px-0 lg:mb-4 lg:px-1">
            <UtehLogo dark />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                title={darkMode ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối'}
                aria-label={darkMode ? 'Chế độ Sáng' : 'Chế độ Tối'}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-sm transition hover:bg-white/15"
              >
                {darkMode ? '☀' : '🌙'}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Đóng menu quản trị' : 'Mở menu quản trị'}
                aria-expanded={mobileMenuOpen}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition hover:bg-white/15 lg:hidden"
              >
                {mobileMenuOpen ? (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                ) : (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile: clean full-height overlay drawer with grouped accordions (no ugly scrollbar) */}
          {mobileMenuOpen && (
            <div className="fixed inset-x-0 bottom-0 top-[60px] z-50 flex flex-col justify-between border-t border-white/10 bg-[#080B12] px-4 pb-5 pt-3 shadow-2xl lg:hidden">
              <div className="no-scrollbar flex-1 space-y-2 overflow-y-auto pb-4">
                {allowedPermissions.includes('overview') && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('overview');
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full rounded-xl px-4 py-3 text-left text-sm font-bold transition ${
                      activeTab === 'overview'
                        ? 'bg-uteh-red text-white'
                        : 'border border-white/[0.06] bg-white/[0.03] text-zinc-100 hover:bg-white/10'
                    }`}
                  >
                    Tổng quan
                  </button>
                )}

                {navGroups.map((group) => {
                  const isOpen = Boolean(openGroups[group.id]);
                  const hasActiveChild = group.items.some((i) => i.id === activeTab);
                  return (
                    <div
                      key={group.id}
                      className={`overflow-hidden rounded-xl border transition ${
                        hasActiveChild
                          ? 'border-red-500/35 bg-white/[0.03]'
                          : 'border-white/[0.06] bg-white/[0.02]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-extrabold uppercase tracking-[0.08em] text-zinc-200"
                      >
                        <span className="flex items-center gap-2">
                          <span>{group.label}</span>
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-zinc-300">
                            {group.items.length}
                          </span>
                        </span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className={`transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-sky-400' : 'text-zinc-400'
                          }`}
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>

                      {isOpen && (
                        <div className="flex flex-col gap-1 border-t border-white/10 p-2">
                          {group.items.map((item) => {
                            const active = activeTab === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => {
                                  setActiveTab(item.id);
                                  setMobileMenuOpen(false);
                                }}
                                className={`w-full rounded-lg px-3.5 py-2.5 text-left text-[13.5px] font-semibold transition ${
                                  active
                                    ? 'bg-uteh-red text-white shadow-sm'
                                    : 'text-zinc-300 hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="shrink-0 flex flex-col gap-2.5 border-t border-white/10 pt-3 text-xs">
                <div className="flex items-center justify-between gap-2 text-zinc-400">
                  <span className="truncate font-semibold text-white">{user.email}</span>
                  <span className="shrink-0 rounded-full bg-uteh-red/20 px-2.5 py-0.5 text-[10px] font-bold text-[#FCA5A5]">
                    {roleLabels[user.role] || user.role}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="flex-1 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 text-center font-bold text-zinc-100 hover:bg-white/10"
                  >
                    ← Trang chủ
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex-1 rounded-xl bg-uteh-red/20 px-3 py-2.5 text-center font-bold text-rose-300 hover:bg-uteh-red/30"
                  >
                    Đăng xuất
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Desktop: grouped collapsible menu */}
          <nav className="hidden flex-col gap-2 lg:flex">
            {allowedPermissions.includes('overview') && (
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-bold transition ${
                  activeTab === 'overview'
                    ? 'bg-uteh-red text-white'
                    : 'text-zinc-200 hover:bg-uteh-darkCard hover:text-white'
                }`}
              >
                Tổng quan
              </button>
            )}

            {navGroups.map((group) => {
              const isOpen = Boolean(openGroups[group.id]);
              const hasActiveChild = group.items.some((i) => i.id === activeTab);
              return (
                <div key={group.id} className="mt-1">
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2 text-left text-[11px] font-bold uppercase tracking-[0.08em] transition ${
                      hasActiveChild ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <span>{group.label}</span>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="ml-3 mt-1 flex flex-col gap-1 border-l border-white/10 pl-3">
                      {group.items.map((item) => {
                        const active = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full rounded-lg px-3 py-1.5 text-left text-[13px] font-semibold transition ${
                              active
                                ? 'bg-uteh-red text-white shadow-sm'
                                : 'text-zinc-300 hover:bg-uteh-darkCard hover:text-white'
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 hidden flex-col gap-2 border-t border-[#2A2A2E] pt-5 text-xs lg:flex">
          <div className="text-zinc-400">
            Đăng nhập: <strong className="text-white">{user.email}</strong>
          </div>
          <div>
            <span className="inline-block rounded-full bg-uteh-red/20 px-2.5 py-0.5 text-[11px] font-bold text-[#FCA5A5]">
              {roleLabels[user.role] || user.role}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            className="flex items-center justify-between rounded-lg border border-[#3F3F46] px-3 py-2 text-left font-semibold text-zinc-200 transition hover:bg-uteh-darkCard"
          >
            <span>{darkMode ? '☀ Chế độ Sáng' : '🌙 Chế độ Tối'}</span>
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                darkMode ? 'bg-amber-400' : 'bg-sky-400'
              }`}
            />
          </button>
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
      <main className="min-w-0 flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-10">
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (() => {
          const canSeeLeads = allowedPermissions.includes('poc');
          const canSeeContent = allowedPermissions.includes('resources');
          const gridCols = canSeeLeads ? 'lg:grid-cols-4' : 'lg:grid-cols-2';

          return (
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold">Tổng quan hệ thống UTEH</h1>
                <p className="mt-0.5 text-xs font-medium text-uteh-muted">
                  Dữ liệu hiển thị theo quyền: <strong>{roleLabels[user.role] || user.role}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={loadOverview}
                disabled={statsLoading}
                className="rounded-lg border border-uteh-border bg-white px-3.5 py-2 text-xs font-bold text-uteh-dark transition hover:border-uteh-dark disabled:opacity-60"
              >
                {statsLoading ? 'Đang tải...' : '↻ Làm mới'}
              </button>
            </div>

            {statsError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-uteh-red">
                {statsError}
              </div>
            )}

            <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${gridCols}`}>
              {canSeeLeads && (
                <>
                  <div className="rounded-2xl border border-uteh-border bg-white p-5">
                    <span className="text-xs font-bold uppercase text-uteh-muted">Tổng đơn PoC</span>
                    <div className="mt-2 text-3xl font-extrabold text-uteh-dark">
                      {stats ? (stats.total_poc ?? 0) : statsLoading ? '…' : 0}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-uteh-border bg-white p-5">
                    <span className="text-xs font-bold uppercase text-uteh-red">Đơn mới chưa xử lý</span>
                    <div className="mt-2 text-3xl font-extrabold text-uteh-red">
                      {stats ? (stats.new_poc ?? 0) : statsLoading ? '…' : 0}
                    </div>
                  </div>
                </>
              )}
              {canSeeLeads && !canSeeContent && (
                <>
                  <div className="rounded-2xl border border-uteh-border bg-white p-5">
                    <span className="text-xs font-bold uppercase text-uteh-muted">Tổng tin liên hệ</span>
                    <div className="mt-2 text-3xl font-extrabold text-uteh-dark">
                      {stats ? (stats.total_contacts ?? 0) : statsLoading ? '…' : 0}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-uteh-border bg-white p-5">
                    <span className="text-xs font-bold uppercase text-uteh-red">Liên hệ mới</span>
                    <div className="mt-2 text-3xl font-extrabold text-uteh-red">
                      {stats ? (stats.new_contacts ?? 0) : statsLoading ? '…' : 0}
                    </div>
                  </div>
                </>
              )}
              {canSeeContent && (
                <>
                  <div className="rounded-2xl border border-uteh-border bg-white p-5">
                    <span className="text-xs font-bold uppercase text-uteh-muted">Tài nguyên & Tin tức</span>
                    <div className="mt-2 text-3xl font-extrabold text-uteh-dark">
                      {stats ? (stats.total_resources ?? 0) : statsLoading ? '…' : 0}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-uteh-border bg-white p-5">
                    <span className="text-xs font-bold uppercase text-uteh-muted">Khách hàng & Đối tác</span>
                    <div className="mt-2 text-3xl font-extrabold text-uteh-dark">
                      {stats ? (stats.total_partners ?? 0) : statsLoading ? '…' : 0}
                    </div>
                  </div>
                </>
              )}
            </div>

            {canSeeLeads && (
              <OverviewCharts
                trend={stats?.daily_trend || []}
                bySector={stats?.by_sector || {}}
                days={chartDays}
                onDaysChange={handleChartDaysChange}
                loading={statsLoading}
                darkMode={darkMode}
              />
            )}

            {canSeeLeads && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-uteh-border bg-white p-6">
                <h2 className="mb-4 text-base font-bold">Phân bổ đơn PoC theo lĩnh vực</h2>
                <div className="flex flex-col gap-4">
                  {['police', 'health', 'cyber', 'enterprise'].map((sec) => {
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
            )}

            {canSeeContent && !canSeeLeads && (
              <div className="rounded-2xl border border-uteh-border bg-white p-6">
                <h2 className="text-base font-bold">Lối tắt biên tập</h2>
                <p className="mt-1 text-sm text-uteh-muted">
                  Tài khoản Biên tập viên chỉ xem và quản lý nội dung công khai, không truy cập dữ liệu khách hàng.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('resources')}
                    className="rounded-xl bg-uteh-red px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#b8141a]"
                  >
                    Quản lý Tài nguyên & Tin tức →
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('partners')}
                    className="rounded-xl border border-uteh-border bg-white px-4 py-2.5 text-xs font-bold text-uteh-dark transition hover:border-uteh-dark"
                  >
                    Quản lý Đối tác →
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('layout')}
                    className="rounded-xl border border-uteh-border bg-white px-4 py-2.5 text-xs font-bold text-uteh-dark transition hover:border-uteh-dark"
                  >
                    Chỉnh Bố cục trang chủ →
                  </button>
                </div>
              </div>
            )}
          </div>
          );
        })()}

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
                <option value="enterprise">Doanh nghiệp</option>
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
                    <th className="px-4 py-3">Phụ trách &amp; Ghi chú</th>
                    <th className="px-4 py-3">Trạng thái</th>
                    <th className="px-4 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-uteh-border">
                  {pocList.map((item) => (
                    <tr key={item.id} className="align-top hover:bg-zinc-50">
                      <td className="px-4 py-3">
                        <div className="font-semibold">{item.full_name}</div>
                        <div className="text-xs text-uteh-muted">{item.email}</div>
                      </td>
                      <td className="px-4 py-3">{item.organization}</td>
                      <td className="px-4 py-3">
                        <span className="inline-block whitespace-nowrap rounded-full bg-uteh-lightGray px-2.5 py-1 text-xs font-semibold">
                          {sectorLabels[item.sector] || item.sector}
                        </span>
                      </td>
                      <td className="max-w-[240px] px-4 py-3 text-xs">
                        {item.assigned_to ? (
                          <div className="font-semibold text-uteh-dark">
                            Phụ trách: {item.assigned_to}
                          </div>
                        ) : null}
                        {item.scheduled_at ? (
                          <div className="text-emerald-700 font-medium">
                            Hẹn: {new Date(item.scheduled_at).toLocaleString('vi-VN', {
                              hour: '2-digit',
                              minute: '2-digit',
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric',
                            })}
                          </div>
                        ) : null}
                        {item.consultation_note ? (
                          <div className="mt-0.5 line-clamp-2 text-uteh-muted">
                            {item.consultation_note}
                          </div>
                        ) : null}
                        {!item.assigned_to && !item.scheduled_at && !item.consultation_note && (
                          <span className="italic text-zinc-400">Chưa có ghi chú</span>
                        )}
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
                        <div className="inline-flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleOpenPocNote(item)}
                            className="whitespace-nowrap rounded-lg bg-uteh-dark px-3 py-1.5 text-xs font-bold text-white transition hover:bg-uteh-red"
                          >
                            Ghi chú
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeletePoc(item)}
                            className="text-xs font-bold text-uteh-red hover:underline"
                          >
                            Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {pocList.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-4 py-8 text-center text-uteh-muted">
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
                        <div className="inline-flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleOpenReply(item)}
                            className="rounded-lg bg-uteh-dark px-3 py-1.5 text-xs font-bold text-white transition hover:bg-uteh-red"
                          >
                            Trả lời
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteContact(item)}
                            className="text-xs font-bold text-uteh-red hover:underline"
                          >
                            Xóa
                          </button>
                        </div>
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

            {/* Mobile card layout (zero horizontal scrolling) */}
            <div className="flex flex-col gap-3 md:hidden">
              {resources.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-col gap-2.5 rounded-2xl border border-uteh-border bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-uteh-red">
                      {categoryLabels[r.category] || r.category}
                    </span>
                    <div className="flex items-center gap-2 text-[11px] text-uteh-muted">
                      {r.is_featured && (
                        <span className="font-bold text-amber-600">★ Nổi bật</span>
                      )}
                      <span>{r.published_at || '—'}</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-bold leading-snug text-uteh-dark">
                      {r.title_vi}
                    </div>
                    {r.title_en && (
                      <div className="mt-0.5 line-clamp-2 text-xs text-uteh-muted">
                        {r.title_en}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-2.5 border-t border-uteh-border pt-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setResourceForm(r);
                        setShowResourceForm(true);
                      }}
                      className="rounded-lg border border-uteh-border px-3.5 py-1.5 text-xs font-bold text-uteh-dark hover:border-uteh-red hover:text-uteh-red"
                    >
                      Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteResource(r)}
                      className="rounded-lg bg-red-50 px-3.5 py-1.5 text-xs font-bold text-uteh-red hover:bg-red-100"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto rounded-2xl border border-uteh-border bg-white md:block">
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

                {/* Logo Upload + Preview + Direct URL */}
                <div className="flex flex-col gap-2 md:col-span-2">
                  <span className="text-xs font-semibold">Logo đơn vị (tùy chọn)</span>
                  <div className="flex flex-col gap-4 rounded-xl border border-uteh-border bg-uteh-lightGray/50 p-4 sm:flex-row sm:items-center">
                    <div className="flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border border-uteh-border bg-white p-2">
                      {partnerForm.logo_url ? (
                        <img
                          src={partnerForm.logo_url}
                          alt="Xem trước logo"
                          className="max-h-14 max-w-full object-contain"
                        />
                      ) : (
                        <span className="text-center text-[11px] text-zinc-400">
                          Chưa có ảnh logo<br />(sẽ dùng icon chữ)
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col gap-2.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-uteh-dark px-4 py-2 text-xs font-bold text-white transition hover:bg-uteh-red">
                          <span>
                            {uploadingPartnerLogo ? 'Đang tải logo...' : 'Chọn logo từ máy tính'}
                          </span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                            onChange={handlePartnerLogoFileChange}
                            disabled={uploadingPartnerLogo}
                            className="hidden"
                          />
                        </label>
                        {partnerForm.logo_url && (
                          <button
                            type="button"
                            onClick={() => setPartnerForm((p) => ({ ...p, logo_url: '' }))}
                            className="rounded-full border border-uteh-border px-3 py-1.5 text-xs font-semibold text-uteh-red hover:bg-red-50"
                          >
                            Gỡ logo
                          </button>
                        )}
                        <span className="text-[11px] text-uteh-muted">
                          PNG/SVG nền trong suốt, JPG, WEBP (≤ 5MB)
                        </span>
                      </div>

                      {partnerLogoError && (
                        <div className="text-xs font-medium text-uteh-red">{partnerLogoError}</div>
                      )}

                      <input
                        type="text"
                        placeholder="Hoặc dán URL logo trực tiếp (VD: https://.../logo.png)"
                        value={partnerForm.logo_url || ''}
                        onChange={(e) =>
                          setPartnerForm((p) => ({ ...p, logo_url: e.target.value }))
                        }
                        className="h-9 rounded-lg border border-uteh-border bg-white px-3 text-xs outline-none focus:border-uteh-red"
                      />
                    </div>
                  </div>
                </div>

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
                    <th className="px-4 py-3">Logo</th>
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
                      <td className="px-4 py-3">
                        <div className="flex h-10 w-24 items-center justify-center rounded-lg border border-uteh-border bg-white p-1">
                          {p.logo_url ? (
                            <img
                              src={p.logo_url}
                              alt={p.name}
                              className="max-h-7 max-w-full object-contain"
                            />
                          ) : (
                            <span className="text-[10px] font-bold text-zinc-400">
                              Icon chữ
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-semibold">{p.name}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            p.type === 'customer'
                              ? 'bg-sky-100 text-sky-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {p.type === 'customer' ? 'Khách hàng' : 'Đối tác công nghệ'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => handleTogglePartnerActive(p)}
                          className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            p.is_active
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-zinc-200 text-zinc-600'
                          }`}
                        >
                          {p.is_active ? 'Đang bật' : 'Đang ẩn'}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setPartnerLogoError('');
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

        {/* TAB: USE CASES */}
        {activeTab === 'use_cases' && allowedPermissions.includes('use_cases') && (
          <UseCasesTab showToast={showToast} onRequestConfirm={setConfirmState} />
        )}

        {/* TAB: TESTIMONIALS */}
        {activeTab === 'testimonials' && allowedPermissions.includes('testimonials') && (
          <TestimonialsTab showToast={showToast} onRequestConfirm={setConfirmState} />
        )}

        {/* TAB: FAQS */}
        {activeTab === 'faqs' && allowedPermissions.includes('faqs') && (
          <FaqsTab showToast={showToast} onRequestConfirm={setConfirmState} />
        )}

        {/* TAB: LAYOUT MANAGER */}
        {activeTab === 'layout' && allowedPermissions.includes('layout') && (
          <LayoutManagerTab showToast={showToast} />
        )}

        {/* TAB: FOOTER MENU MANAGER */}
        {activeTab === 'footer' && allowedPermissions.includes('footer') && (
          <FooterManagerTab showToast={showToast} />
        )}

        {/* TAB: RBAC & STAFF ACCOUNTS */}
        {activeTab === 'rbac' && allowedPermissions.includes('rbac') && (
          <RbacUsersTab
            currentUser={user}
            showToast={showToast}
            onRequestConfirm={setConfirmState}
          />
        )}

        {/* TAB: AUDIT LOGS */}
        {activeTab === 'audit_logs' && allowedPermissions.includes('audit_logs') && (
          <AuditLogTab />
        )}

        {/* TAB: TRASH */}
        {activeTab === 'trash' && allowedPermissions.includes('trash') && (
          <TrashTab showToast={showToast} onRequestConfirm={setConfirmState} />
        )}

        {/* TAB: INFRASTRUCTURE & BACKUP */}
        {activeTab === 'infrastructure' && allowedPermissions.includes('infrastructure') && (
          <InfrastructureTab showToast={showToast} />
        )}

        {/* TAB 5: SITE SETTINGS */}
        {activeTab === 'settings' && allowedPermissions.includes('settings') && (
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

      {pocNoteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => !pocNoteSaving && setPocNoteTarget(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-uteh-border bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-uteh-dark px-6 py-4 text-white">
              <div>
                <h3 className="m-0 text-base font-extrabold">Ghi chú tư vấn &amp; Lịch hẹn PoC</h3>
                <p className="m-0 mt-0.5 text-xs text-zinc-300">
                  {pocNoteTarget.full_name} · {pocNoteTarget.organization}
                </p>
              </div>
              <button
                type="button"
                disabled={pocNoteSaving}
                onClick={() => setPocNoteTarget(null)}
                className="rounded-lg border border-white/20 px-2.5 py-1 text-xs font-bold text-zinc-200 hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSavePocNote} className="flex flex-col gap-4 p-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-xs font-bold text-uteh-dark">
                  Người phụ trách
                  <input
                    type="text"
                    placeholder="VD: Nguyễn Văn B (Kỹ sư)"
                    value={pocNoteForm.assigned_to}
                    onChange={(e) =>
                      setPocNoteForm((p) => ({ ...p, assigned_to: e.target.value }))
                    }
                    className="h-10 rounded-xl border border-zinc-300 px-3 text-sm font-normal outline-none focus:border-uteh-red"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-bold text-uteh-dark">
                  Trạng thái xử lý
                  <select
                    value={pocNoteForm.status}
                    onChange={(e) => setPocNoteForm((p) => ({ ...p, status: e.target.value }))}
                    className="h-10 rounded-xl border border-zinc-300 bg-white px-3 text-sm font-normal outline-none focus:border-uteh-red"
                  >
                    {statusOptions.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5 text-xs font-bold text-uteh-dark">
                Lịch hẹn Demo / PoC
                <input
                  type="datetime-local"
                  value={pocNoteForm.scheduled_at}
                  onChange={(e) =>
                    setPocNoteForm((p) => ({ ...p, scheduled_at: e.target.value }))
                  }
                  className="h-10 rounded-xl border border-zinc-300 px-3 text-sm font-normal outline-none focus:border-uteh-red"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-bold text-uteh-dark">
                Ghi chú tư vấn (kết quả gọi điện, quy mô, nhu cầu…)
                <textarea
                  rows={4}
                  placeholder="VD: Đã gọi lúc 09:30, bệnh viện 300 giường, muốn demo Netskope One DLP & EDM qua Google Meet..."
                  value={pocNoteForm.consultation_note}
                  onChange={(e) =>
                    setPocNoteForm((p) => ({ ...p, consultation_note: e.target.value }))
                  }
                  className="rounded-xl border border-zinc-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-uteh-red"
                />
              </label>

              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  disabled={pocNoteSaving}
                  onClick={() => setPocNoteTarget(null)}
                  className="rounded-full border border-uteh-border px-4 py-2 text-xs font-bold text-uteh-dark hover:bg-uteh-lightGray"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={pocNoteSaving}
                  className="rounded-full bg-uteh-red px-5 py-2 text-xs font-bold text-white transition hover:bg-[#b8141a] disabled:opacity-60"
                >
                  {pocNoteSaving ? 'Đang lưu...' : 'Lưu ghi chú'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {replyTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => !replySending && setReplyTarget(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-uteh-border bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-uteh-dark px-6 py-4 text-white">
              <div>
                <h3 className="m-0 text-base font-extrabold">Trả lời qua Email</h3>
                <p className="m-0 mt-0.5 text-xs text-zinc-300">
                  Tới: {replyTarget.full_name} ({replyTarget.email})
                </p>
              </div>
              <button
                type="button"
                disabled={replySending}
                onClick={() => setReplyTarget(null)}
                className="rounded-lg border border-white/20 px-2.5 py-1 text-xs font-bold text-zinc-200 hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSendReply} className="flex flex-col gap-4 p-6">
              <div className="rounded-xl border-l-4 border-uteh-red bg-uteh-lightGray px-4 py-3 text-xs text-zinc-700">
                <div className="mb-1 font-bold text-uteh-dark">
                  Tin nhắn gốc ({contactSubjectLabels[replyTarget.subject] || replyTarget.subject}):
                </div>
                <div className="whitespace-pre-line">{replyTarget.message}</div>
              </div>

              <label className="flex flex-col gap-1.5 text-xs font-bold text-uteh-dark">
                Nội dung phản hồi
                <textarea
                  rows={5}
                  value={replyText}
                  onChange={(e) => {
                    setReplyText(e.target.value);
                    if (replyError) setReplyError('');
                  }}
                  placeholder="Nhập nội dung trả lời khách hàng..."
                  className="rounded-xl border border-zinc-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-uteh-red"
                />
              </label>

              {replyError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-uteh-red">
                  {replyError}
                </div>
              )}

              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  disabled={replySending}
                  onClick={() => setReplyTarget(null)}
                  className="rounded-full border border-uteh-border px-4 py-2 text-xs font-bold text-uteh-dark hover:bg-uteh-lightGray"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={replySending || replyText.trim().length < 5}
                  className="rounded-full bg-uteh-red px-5 py-2 text-xs font-bold text-white transition hover:bg-[#b8141a] disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:text-zinc-500"
                >
                  {replySending ? 'Đang gửi email...' : 'Gửi phản hồi qua email'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(confirmState)}
        title={confirmState?.title}
        message={confirmState?.message}
        itemLabel={confirmState?.itemLabel}
        loading={confirmLoading}
        onConfirm={executeConfirm}
        onCancel={() => setConfirmState(null)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[60] w-full max-w-sm animate-panel-in px-4 sm:px-0"
        >
          <div
            className={`flex items-start gap-3 rounded-2xl border p-4 shadow-[0_18px_50px_rgba(0,0,0,0.4)] backdrop-blur-md ${
              toast.type === 'error'
                ? darkMode
                  ? 'border-red-500/40 bg-[#1B0E12]/95 text-red-200'
                  : 'border-red-200 bg-white/95 text-red-800'
                : darkMode
                  ? 'border-emerald-500/40 bg-[#0D1916]/95 text-emerald-200'
                  : 'border-emerald-200 bg-white/95 text-emerald-900'
            }`}
          >
            <span
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                toast.type === 'error'
                  ? 'bg-red-500/20 text-red-500'
                  : 'bg-emerald-500/20 text-emerald-500'
              }`}
              aria-hidden="true"
            >
              {toast.type === 'error' ? '!' : '✓'}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-extrabold uppercase tracking-wider opacity-75">
                {toast.type === 'error' ? 'Có lỗi xảy ra' : 'Thông báo'}
              </div>
              <div className="mt-0.5 text-sm font-semibold leading-snug">
                {toast.message}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Đóng thông báo"
              className="rounded-lg px-1.5 py-0.5 text-xs font-bold opacity-60 transition hover:opacity-100"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
