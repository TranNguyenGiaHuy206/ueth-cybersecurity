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
  lang,
  onSelectLang,
  t,
  onBackHome,
  onOpenSearch,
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
    : settings?.office_address || t.footer.officeAddress;
  const hotline = settings?.hotline || '1900 636 888';
  const emailContact = settings?.contact_email || 'lienhe@uteh.vn';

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
    <div className="min-h-screen w-full bg-white text-uteh-dark">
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
        onOpenContact={() => {}}
        isContactPage
        t={t}
      />

      <main>
        {/* Dark Hero Band */}
        <section className="relative overflow-hidden bg-uteh-dark px-6 py-16 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-uteh-red/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-[1280px]">
            <div className="mb-4 flex items-center gap-2 text-sm text-zinc-400">
              <button
                type="button"
                onClick={onBackHome}
                className="transition hover:text-white"
              >
                {isEn ? 'Home' : 'Trang chủ'}
              </button>
              <span>/</span>
              <span className="font-semibold text-white">
                {isEn ? 'Contact' : 'Liên hệ'}
              </span>
            </div>

            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[720px]">
                <span className="inline-flex items-center gap-2 rounded-full border border-uteh-red/40 bg-uteh-red/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.08em] text-[#FCA5A5]">
                  <span className="h-1.5 w-1.5 rounded-full bg-uteh-red" />
                  {isEn ? 'Direct Communication' : 'Kênh liên hệ trực tiếp'}
                </span>
                <h1 className="mt-4 m-0 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-5xl">
                  {isEn ? 'Contact UTEH' : 'Liên hệ với UTEH'}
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
                className="self-start rounded-full border border-uteh-red/60 bg-uteh-red/15 px-6 py-3 text-sm font-bold text-[#FCA5A5] transition hover:bg-uteh-red hover:text-white lg:self-auto"
              >
                {isEn ? '24/7 Emergency Response →' : 'Ứng cứu sự cố khẩn 24/7 →'}
              </button>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <RevealOnScroll>
          <section className="bg-uteh-lightGray px-6 py-12">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-5 md:grid-cols-3">
            <div className="flex flex-col gap-3 rounded-2xl border border-uteh-border bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-uteh-red">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h2 className="m-0 text-base font-extrabold text-uteh-dark">
                {isEn ? 'Headquarters' : 'Văn phòng trụ sở'}
              </h2>
              <p className="m-0 text-sm leading-relaxed text-uteh-muted">{officeAddress}</p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-uteh-border bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-uteh-red">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <h2 className="m-0 text-base font-extrabold text-uteh-dark">
                {isEn ? 'Hotline (24/7)' : 'Hotline tư vấn & SOC 24/7'}
              </h2>
              <a
                href={`tel:${hotline.replace(/\s+/g, '')}`}
                className="text-lg font-extrabold text-uteh-red hover:underline"
              >
                {hotline}
              </a>
              <span className="text-xs text-uteh-muted">
                {isEn ? 'Mon–Fri: 08:00–17:30 · SOC: 24/7/365' : 'T2–T6: 08:00–17:30 · Trực SOC: 24/7/365'}
              </span>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-uteh-border bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-uteh-red">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <h2 className="m-0 text-base font-extrabold text-uteh-dark">
                {isEn ? 'Work Email' : 'Email liên hệ'}
              </h2>
              <a
                href={`mailto:${emailContact}`}
                className="text-base font-bold text-uteh-red hover:underline"
              >
                {emailContact}
              </a>
              <span className="text-xs text-uteh-muted">
                {isEn ? 'Response within 2 business hours.' : 'Phản hồi trong vòng 2 giờ làm việc.'}
              </span>
            </div>
          </div>
        </section>
        </RevealOnScroll>

        {/* Dedicated Contact Form + Map */}
        <RevealOnScroll delay={80}>
        <section className="px-6 py-16">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-uteh-border bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
              <h2 className="m-0 text-2xl font-extrabold text-uteh-dark">
                {isEn ? 'Send a direct message' : 'Gửi tin nhắn liên hệ'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-uteh-muted">
                {isEn
                  ? 'Separate from PoC demo bookings — use this form for quotations, partnerships, or general inquiries.'
                  : 'Dành cho báo giá, trao đổi hợp tác, hỗ trợ kỹ thuật hoặc câu hỏi chung.'}
              </p>

              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                    <span>
                      {isEn ? 'Full name' : 'Họ và tên'} <span className="text-uteh-red">*</span>
                    </span>
                    <input
                      type="text"
                      name="full_name"
                      autoComplete="name"
                      placeholder={isEn ? 'Nguyen Van A' : 'Nguyễn Văn A'}
                      value={form.full_name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`h-11 rounded-[10px] border px-3 text-[15px] font-normal outline-none transition ${
                        errors.full_name
                          ? 'border-uteh-red bg-red-50/40'
                          : 'border-zinc-300 focus:border-uteh-red'
                      }`}
                    />
                    {errors.full_name && (
                      <span className="text-xs font-medium text-uteh-red">{errors.full_name[0]}</span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                    <span>
                      {isEn ? 'Email' : 'Email liên hệ'} <span className="text-uteh-red">*</span>
                    </span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder={isEn ? 'name@company.com' : 'ten@donvi.vn'}
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`h-11 rounded-[10px] border px-3 text-[15px] font-normal outline-none transition ${
                        errors.email
                          ? 'border-uteh-red bg-red-50/40'
                          : emailIsValid
                            ? 'border-emerald-500 bg-emerald-50/30 focus:border-emerald-600'
                            : 'border-zinc-300 focus:border-uteh-red'
                      }`}
                    />
                    {errors.email ? (
                      <span className="text-xs font-medium text-uteh-red">{errors.email[0]}</span>
                    ) : emailIsValid ? (
                      <span className="text-xs font-medium text-emerald-700">
                        ✓ {isEn ? 'Valid email.' : 'Email hợp lệ.'}
                      </span>
                    ) : null}
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                    <span>{isEn ? 'Phone number' : 'Số điện thoại'}</span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="09xx xxx xxx"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`h-11 rounded-[10px] border px-3 text-[15px] font-normal outline-none transition ${
                        errors.phone
                          ? 'border-uteh-red bg-red-50/40'
                          : 'border-zinc-300 focus:border-uteh-red'
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-xs font-medium text-uteh-red">{errors.phone[0]}</span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                    <span>
                      {isEn ? 'Subject' : 'Chủ đề'} <span className="text-uteh-red">*</span>
                    </span>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="h-11 rounded-[10px] border border-zinc-300 bg-white px-3 text-[15px] font-normal outline-none focus:border-uteh-red"
                    >
                      {subjects.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                  <span>
                    {isEn ? 'Message' : 'Nội dung tin nhắn'} <span className="text-uteh-red">*</span>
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
                    className={`rounded-[10px] border px-3 py-2.5 text-[15px] font-normal outline-none transition ${
                      errors.message
                        ? 'border-uteh-red bg-red-50/40'
                        : 'border-zinc-300 focus:border-uteh-red'
                    }`}
                  />
                  {errors.message && (
                    <span className="text-xs font-medium text-uteh-red">{errors.message[0]}</span>
                  )}
                </label>

                {statusMessage && (
                  <div
                    role="status"
                    className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                      statusType === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-red-200 bg-red-50 text-uteh-red'
                    }`}
                  >
                    {statusMessage}
                  </div>
                )}

                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting || !isFormComplete}
                    className="rounded-full bg-uteh-red px-7 py-3.5 text-[15px] font-bold text-white transition hover:bg-[#b8141a] disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:text-zinc-500"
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
                    <span className="text-xs font-medium text-uteh-muted">
                      {isEn
                        ? 'Please fill all required fields (*) with a valid email.'
                        : 'Vui lòng nhập đủ (*), email hợp lệ và nội dung tối thiểu 10 ký tự.'}
                    </span>
                  )}
                </div>
              </form>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-uteh-border bg-uteh-lightGray shadow-sm">
                <iframe
                  title={isEn ? 'UTEH Office Map' : 'Bản đồ văn phòng UTEH'}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=105.7805%2C21.0245%2C105.8045%2C21.0415&layer=mapnik&marker=21.033%2C105.7925"
                  className="h-[340px] w-full border-0"
                  loading="lazy"
                />
                <div className="flex items-center justify-between gap-3 bg-white px-5 py-3.5 text-xs">
                  <span className="font-semibold text-uteh-dark">{officeAddress}</span>
                  <a
                    href="https://www.openstreetmap.org/?mlat=21.033&mlon=105.7925#map=15/21.033/105.7925"
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 font-bold text-uteh-red hover:underline"
                  >
                    {isEn ? 'Open map →' : 'Mở bản đồ →'}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-uteh-border bg-uteh-dark p-6 text-white">
                <h3 className="m-0 text-base font-extrabold">
                  {isEn ? 'Working Hours' : 'Giờ làm việc & Tiếp nhận'}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  <li className="flex justify-between gap-2">
                    <span>{isEn ? 'Monday – Friday' : 'Thứ 2 – Thứ 6'}</span>
                    <strong className="text-white">08:00 – 17:30</strong>
                  </li>
                  <li className="flex justify-between gap-2">
                    <span>{isEn ? 'Saturday' : 'Thứ 7'}</span>
                    <strong className="text-white">08:00 – 12:00</strong>
                  </li>
                  <li className="flex justify-between gap-2 border-t border-white/10 pt-2">
                    <span className="text-[#FCA5A5]">
                      {isEn ? 'SOC Monitoring & IR' : 'Giám sát SOC & Ứng cứu'}
                    </span>
                    <strong className="text-[#FCA5A5]">24/7 / 365</strong>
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
        lang={lang}
        t={t}
        onOpenLegal={onOpenLegal}
        onOpenIncident={onOpenIncident}
      />

      <BackToTopButton lang={lang} />
    </div>
  );
}
