import { useState } from 'react';
import { submitContactMessage } from '../services/landingService';
import AnnouncementBar from '../components/layout/AnnouncementBar';
import HeaderNav from '../components/layout/HeaderNav';
import Footer from '../components/layout/Footer';
import BackToTopButton from '../components/common/BackToTopButton';
import RevealOnScroll from '../components/common/RevealOnScroll';

const initialForm = {
  full_name: '',
  email: '',
  phone: '',
  subject: 'pricing',
  message: '',
};

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/;
const PHONE_REGEX = /^[0-9+\-\s().]{8,20}$/;

function isValidEmailFormat(email) {
  if (!email || email.includes('..')) return false;
  return EMAIL_REGEX.test(email);
}

export default function ContactPage({
  settings,
  footerConfig,
  lang,
  onSelectLang,
  t,
  onBackHome,
  onOpenSearch,
  onOpenSolution,
  onOpenIncident,
  onOpenLegal,
}) {
  const isEn = lang === 'en';
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState('');

  const officeAddress = isEn
    ? t.footer.officeAddress
    : settings?.office_address || '';
  const hotline = settings?.hotline || '';
  const emailContact = settings?.contact_email || '';
  const mapQuery = encodeURIComponent(officeAddress || '103A Nguyễn Đình Chiểu, Quảng Ngãi');

  const subjects = [
    { value: 'pricing', label: isEn ? 'Pricing & Quotation' : 'Báo giá giải pháp' },
    { value: 'partnership', label: isEn ? 'Partnership & Collaboration' : 'Hợp tác & Đối tác' },
    { value: 'support', label: isEn ? 'Technical Support' : 'Hỗ trợ kỹ thuật' },
    { value: 'other', label: isEn ? 'Other Inquiry' : 'Nội dung khác' },
  ];

  const validateField = (name, value) => {
    const trimmed = String(value || '').trim();
    if (name === 'full_name' && !trimmed) {
      return isEn ? 'Please enter your full name.' : 'Vui lòng nhập họ và tên.';
    }
    if (name === 'email') {
      if (!trimmed) return isEn ? 'Please enter your email.' : 'Vui lòng nhập email liên hệ.';
      if (!isValidEmailFormat(trimmed)) {
        return isEn
          ? 'Please enter a valid email address (e.g., name@organization.com).'
          : 'Địa chỉ email không đúng định dạng (ví dụ: ten@donvi.vn).';
      }
    }
    if (name === 'phone' && trimmed && !PHONE_REGEX.test(trimmed)) {
      return isEn ? 'Invalid phone number.' : 'Số điện thoại không hợp lệ.';
    }
    if (name === 'message') {
      if (!trimmed) return isEn ? 'Please enter your message.' : 'Vui lòng nhập nội dung tin nhắn.';
      if (trimmed.length < 10) {
        return isEn
          ? 'Message must be at least 10 characters.'
          : 'Nội dung tin nhắn cần ít nhất 10 ký tự.';
      }
    }
    return undefined;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name] || errors[name]) {
      const msg = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: msg ? [msg] : undefined }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const msg = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: msg ? [msg] : undefined }));
  };

  const trimmedEmail = form.email.trim();
  const trimmedPhone = form.phone.trim();
  const emailIsValid = Boolean(trimmedEmail) && isValidEmailFormat(trimmedEmail) && !errors.email;
  const phoneIsValid = !trimmedPhone || PHONE_REGEX.test(trimmedPhone);
  const isFormComplete =
    Boolean(form.full_name.trim()) &&
    emailIsValid &&
    phoneIsValid &&
    form.message.trim().length >= 10;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage('');
    setStatusType('');

    const payload = {
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      subject: form.subject,
      message: form.message.trim(),
    };
    setForm({ ...payload, phone: payload.phone || '' });

    const nextErrors = {};
    ['full_name', 'email', 'phone', 'message'].forEach((field) => {
      const msg = validateField(field, payload[field] || '');
      if (msg) nextErrors[field] = [msg];
    });

    if (Object.keys(nextErrors).length > 0) {
      setTouched({ full_name: true, email: true, phone: true, message: true });
      setErrors(nextErrors);
      setStatusType('error');
      setStatusMessage(
        isEn ? 'Please check the highlighted fields below.' : 'Vui lòng kiểm tra lại thông tin bên dưới.'
      );
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      const res = await submitContactMessage(payload);
      setStatusType('success');
      setStatusMessage(
        res.message ||
          (isEn
            ? 'Your message has been sent successfully.'
            : 'Đã tiếp nhận tin nhắn liên hệ thành công.')
      );
      setForm(initialForm);
      setTouched({});
    } catch (err) {
      setStatusType('error');
      if (err.response?.status === 422 && err.response?.data?.errors) {
        setErrors(err.response.data.errors);
        setStatusMessage(
          isEn ? 'Please check the highlighted fields below.' : 'Vui lòng kiểm tra lại thông tin bên dưới.'
        );
      } else {
        setStatusMessage(t.demo.networkError);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#05060A] text-white">
      <AnnouncementBar
        text={isEn ? t.announcementText : settings.announcement_text}
        ctaLabel={t.announcementCta}
        underAttackLabel={t.nav.underAttack}
        onOpenIncident={onOpenIncident}
      />

      <HeaderNav
        lang={lang}
        onSelectLang={onSelectLang}
        onOpenSearch={onOpenSearch}
        onNavigateHome={onBackHome}
        onOpenSolution={onOpenSolution}
        onOpenContact={() => {}}
        isContactPage
        t={t}
      />

      <main className="bg-[#05060A]">
        {/* Dark 3-color Hero Band (Obsidian + Wine Red + Ice Blue) */}
        <section className="relative overflow-hidden bg-[#05060A] px-6 py-16 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-35 blur-[110px]"
            style={{ background: 'radial-gradient(circle, #8E141C 0%, transparent 72%)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full opacity-25 blur-[110px]"
            style={{ background: 'radial-gradient(circle, #38BDF8 0%, transparent 72%)' }}
          />
          <div className="relative mx-auto max-w-[1280px]">
            <div className="mb-4 flex items-center gap-2 text-sm text-zinc-400">
              <button
                type="button"
                onClick={onBackHome}
                className="transition hover:text-sky-300"
              >
                {isEn ? 'Home' : 'Trang chủ'}
              </button>
              <span>/</span>
              <span className="font-semibold text-white">
                {isEn ? 'Contact' : 'Liên hệ'}
              </span>
            </div>

            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[740px]">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.08em] text-sky-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                  {isEn ? 'Direct Communication' : 'Kênh liên hệ trực tiếp'}
                </span>
                <h1 className="mt-4 m-0 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-5xl">
                  {isEn ? (
                    <>Contact <span className="uteh-fire-text">UTEH</span></>
                  ) : (
                    <>Liên hệ với <span className="uteh-fire-text">UTEH</span></>
                  )}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-zinc-300">
                  {isEn
                    ? 'Questions about pricing, partnerships, or technical support? Send us a direct message and our team will reply promptly.'
                    : 'Cần báo giá, trao đổi hợp tác hoặc hỗ trợ kỹ thuật? Gửi tin nhắn trực tiếp để đội ngũ UTEH phản hồi nhanh chóng.'}
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenIncident}
                className="self-start rounded-full border border-red-500/60 bg-red-600/15 px-6 py-3 text-sm font-bold text-rose-200 shadow-[0_6px_22px_rgba(215,25,32,0.22)] transition hover:bg-uteh-red hover:text-white lg:self-auto"
              >
                {isEn ? '24/7 Emergency Response →' : 'Ứng cứu sự cố khẩn 24/7 →'}
              </button>
            </div>
          </div>
          <div className="uteh-divider-beam absolute inset-x-0 bottom-0" aria-hidden="true" />
        </section>

        {/* Contact Info Cards */}
        <RevealOnScroll>
          <section className="relative bg-[#05060A] px-6 py-12">
            <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-5 md:grid-cols-3">
              <div className="uteh-card-violet flex flex-col gap-3 rounded-2xl p-6 transition duration-300 hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-300">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <h2 className="m-0 text-base font-extrabold text-white">
                  {isEn ? 'Headquarters' : 'Văn phòng trụ sở'}
                </h2>
                <p className="m-0 text-sm leading-relaxed text-zinc-300">{officeAddress}</p>
              </div>

              <div className="uteh-card-violet flex flex-col gap-3 rounded-2xl p-6 transition duration-300 hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/35 bg-red-500/15 text-rose-400">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <h2 className="m-0 text-base font-extrabold text-white">
                  {isEn ? 'Hotline (24/7)' : 'Hotline tư vấn & SOC 24/7'}
                </h2>
                <a
                  href={`tel:${hotline.replace(/\s+/g, '')}`}
                  className="text-lg font-extrabold text-sky-300 hover:text-white hover:underline"
                >
                  {hotline}
                </a>
                <span className="text-xs text-zinc-400">
                  {isEn ? 'Mon–Fri: 08:00–17:30 · SOC: 24/7/365' : 'T2–T6: 08:00–17:30 · Trực SOC: 24/7/365'}
                </span>
              </div>

              <div className="uteh-card-violet flex flex-col gap-3 rounded-2xl p-6 transition duration-300 hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-400/35 bg-rose-500/15 text-rose-300">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <h2 className="m-0 text-base font-extrabold text-white">
                  {isEn ? 'Work Email' : 'Email liên hệ'}
                </h2>
                <a
                  href={`mailto:${emailContact}`}
                  className="text-base font-bold text-rose-400 hover:text-sky-300 hover:underline"
                >
                  {emailContact}
                </a>
                <span className="text-xs text-zinc-400">
                  {isEn ? 'Response within 2 business hours.' : 'Phản hồi trong vòng 2 giờ làm việc.'}
                </span>
              </div>
            </div>
          </section>
        </RevealOnScroll>

        {/* Dedicated Contact Form + Map */}
        <RevealOnScroll delay={80}>
        <section className="relative bg-[#05060A] px-6 pb-20 pt-8">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/15 bg-[#090D16] p-7 shadow-2xl sm:p-9 lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-sky-400">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>{isEn ? 'DIRECT INQUIRY' : 'BIỂU MẪU LIÊN HỆ'}</span>
              </div>
              <h2 className="mt-2 m-0 text-2xl font-extrabold text-white">
                {isEn ? 'Send a direct message' : 'Gửi tin nhắn liên hệ'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {isEn
                  ? 'Separate from PoC demo bookings — use this form for quotations, partnerships, or general inquiries.'
                  : 'Dành cho báo giá, trao đổi hợp tác, hỗ trợ kỹ thuật hoặc câu hỏi chung.'}
              </p>

              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-zinc-200">
                    <span>
                      {isEn ? 'Full name' : 'Họ và tên'} <span className="text-rose-400">*</span>
                    </span>
                    <input
                      type="text"
                      name="full_name"
                      autoComplete="name"
                      placeholder={isEn ? 'Nguyen Van A' : 'Nguyễn Văn A'}
                      value={form.full_name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`h-11 rounded-[10px] border bg-[#0E131F] px-3 text-[15px] font-normal text-white placeholder-zinc-500 outline-none transition ${
                        errors.full_name
                          ? 'border-red-500 bg-red-500/10'
                          : 'border-white/15 focus:border-sky-400'
                      }`}
                    />
                    {errors.full_name && (
                      <span className="text-xs font-medium text-rose-400">{errors.full_name[0]}</span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-zinc-200">
                    <span>
                      {isEn ? 'Email' : 'Email liên hệ'} <span className="text-rose-400">*</span>
                    </span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder={isEn ? 'name@company.com' : 'ten@donvi.vn'}
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`h-11 rounded-[10px] border bg-[#0E131F] px-3 text-[15px] font-normal text-white placeholder-zinc-500 outline-none transition ${
                        errors.email
                          ? 'border-red-500 bg-red-500/10'
                          : emailIsValid
                            ? 'border-emerald-500/70 bg-emerald-500/10'
                            : 'border-white/15 focus:border-sky-400'
                      }`}
                    />
                    {errors.email ? (
                      <span className="text-xs font-medium text-rose-400">{errors.email[0]}</span>
                    ) : emailIsValid ? (
                      <span className="text-xs font-medium text-emerald-400">
                        ✓ {isEn ? 'Valid email.' : 'Email hợp lệ.'}
                      </span>
                    ) : null}
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-zinc-200">
                    <span>{isEn ? 'Phone number' : 'Số điện thoại'}</span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="09xx xxx xxx"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`h-11 rounded-[10px] border bg-[#0E131F] px-3 text-[15px] font-normal text-white placeholder-zinc-500 outline-none transition ${
                        errors.phone
                          ? 'border-red-500 bg-red-500/10'
                          : 'border-white/15 focus:border-sky-400'
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-xs font-medium text-rose-400">{errors.phone[0]}</span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-zinc-200">
                    <span>
                      {isEn ? 'Subject' : 'Chủ đề'} <span className="text-rose-400">*</span>
                    </span>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="h-11 rounded-[10px] border border-white/15 bg-[#0E131F] px-3 text-[15px] font-normal text-white outline-none focus:border-sky-400"
                    >
                      {subjects.map((s) => (
                        <option key={s.value} value={s.value} className="bg-[#0E131F] text-white">
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-zinc-200">
                  <span>
                    {isEn ? 'Message' : 'Nội dung tin nhắn'} <span className="text-rose-400">*</span>
                  </span>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder={
                      isEn
                        ? 'Describe your request, project timeline, or support question (min. 10 characters)...'
                        : 'Mô tả ngắn nhu cầu báo giá, hợp tác hoặc câu hỏi của bạn (ít nhất 10 ký tự)...'
                    }
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`rounded-[10px] border bg-[#0E131F] px-3 py-2.5 text-[15px] font-normal text-white placeholder-zinc-500 outline-none transition ${
                      errors.message
                        ? 'border-red-500 bg-red-500/10'
                        : 'border-white/15 focus:border-sky-400'
                    }`}
                  />
                  {errors.message && (
                    <span className="text-xs font-medium text-rose-400">{errors.message[0]}</span>
                  )}
                </label>

                {statusMessage && (
                  <div
                    role="status"
                    className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                      statusType === 'success'
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                        : 'border-red-500/40 bg-red-500/10 text-rose-300'
                    }`}
                  >
                    {statusMessage}
                  </div>
                )}

                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting || !isFormComplete}
                    className="rounded-full bg-uteh-red px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_6px_22px_rgba(215,25,32,0.3)] transition hover:bg-[#b8141a] disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400 disabled:shadow-none"
                  >
                    {submitting
                      ? isEn
                        ? 'Sending...'
                        : 'Đang gửi...'
                      : isEn
                        ? 'Send Message'
                        : 'Gửi tin nhắn'}
                  </button>
                  {!isFormComplete && !submitting && (
                    <span className="text-xs font-medium text-zinc-400">
                      {isEn
                        ? 'Please fill all required fields (*) with a valid email.'
                        : 'Vui lòng nhập đủ (*), email hợp lệ và nội dung tối thiểu 10 ký tự.'}
                    </span>
                  )}
                </div>
              </form>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#090D16] shadow-2xl">
                <iframe
                  title={isEn ? 'UTEH Office Map' : 'Bản đồ văn phòng UTEH'}
                  src={`https://maps.google.com/maps?q=${mapQuery}&z=15&hl=${isEn ? 'en' : 'vi'}&output=embed`}
                  className="h-[340px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#0C111C] px-5 py-3.5 text-xs">
                  <span className="font-semibold text-zinc-200">{officeAddress}</span>
                  <a
                    href={`https://www.google.com/maps?q=${mapQuery}`}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 font-bold text-sky-300 hover:text-white hover:underline"
                  >
                    {isEn ? 'Open map →' : 'Mở bản đồ →'}
                  </a>
                </div>
              </div>

              <div className="uteh-card-fire rounded-2xl border border-white/15 p-6 text-white shadow-2xl">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-rose-200">
                  {isEn ? 'SUPPORT SCHEDULE' : 'LỊCH TRỰC HỖ TRỢ'}
                </div>
                <h3 className="mt-1 m-0 text-base font-extrabold">
                  {isEn ? 'Working Hours' : 'Giờ làm việc & Tiếp nhận'}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-rose-100/90">
                  <li className="flex justify-between gap-2">
                    <span>{isEn ? 'Monday – Friday' : 'Thứ 2 – Thứ 6'}</span>
                    <strong className="text-white">08:00 – 17:30</strong>
                  </li>
                  <li className="flex justify-between gap-2">
                    <span>{isEn ? 'Saturday' : 'Thứ 7'}</span>
                    <strong className="text-white">08:00 – 12:00</strong>
                  </li>
                  <li className="flex justify-between gap-2 border-t border-white/15 pt-2">
                    <span className="font-semibold text-sky-300">
                      {isEn ? 'SOC Monitoring & IR' : 'Giám sát SOC & Ứng cứu'}
                    </span>
                    <strong className="text-sky-300">24/7 / 365</strong>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        </RevealOnScroll>
      </main>

      <Footer
        settings={settings}
        footerConfig={footerConfig}
        lang={lang}
        t={t}
        onOpenLegal={onOpenLegal}
        onOpenIncident={onOpenIncident}
      />

      <BackToTopButton lang={lang} />
    </div>
  );
}
