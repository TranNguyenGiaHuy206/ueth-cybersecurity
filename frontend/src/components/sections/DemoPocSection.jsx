import { useEffect, useState } from 'react';
import { submitPocRequest } from '../../services/landingService';
import DemoTourModal from '../common/DemoTourModal';

const initialForm = {
  full_name: '',
  organization: '',
  email: '',
  sector: 'police',
  consent_accepted: false,
};

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/;

function isValidEmailFormat(email) {
  if (!email || email.includes('..')) return false;
  return EMAIL_REGEX.test(email);
}

export default function DemoPocSection({ lang, t, preferredSector }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState(''); // 'success' | 'error'
  const [submitting, setSubmitting] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  const validateField = (name, value) => {
    const errText = t.demo.errors;
    if (name === 'full_name') {
      if (!String(value || '').trim()) return errText.fullNameRequired;
    }
    if (name === 'organization') {
      if (!String(value || '').trim()) return errText.organizationRequired;
    }
    if (name === 'email') {
      const trimmed = String(value || '').trim();
      if (!trimmed) return errText.emailRequired;
      if (trimmed.length > 150) return errText.emailTooLong;
      if (!isValidEmailFormat(trimmed)) return errText.emailInvalid;
    }
    if (name === 'sector') {
      if (!['police', 'health', 'cyber'].includes(value)) return errText.sectorRequired;
    }
    if (name === 'consent_accepted') {
      if (!value) return errText.consentRequired;
    }
    return undefined;
  };

  const validateForm = (data) => {
    const nextErrors = {};
    ['full_name', 'organization', 'email', 'sector', 'consent_accepted'].forEach((field) => {
      const msg = validateField(field, data[field]);
      if (msg) nextErrors[field] = [msg];
    });
    return nextErrors;
  };

  useEffect(() => {
    if (preferredSector) {
      setForm((prev) => ({ ...prev, sector: preferredSector }));
    }
  }, [preferredSector]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setForm((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (touched[name] || errors[name]) {
      const msg = validateField(name, nextValue);
      setErrors((prev) => ({
        ...prev,
        [name]: msg ? [msg] : undefined,
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const msg = validateField(name, fieldValue);
    setErrors((prev) => ({
      ...prev,
      [name]: msg ? [msg] : undefined,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage('');
    setStatusType('');

    const payload = {
      ...form,
      full_name: form.full_name.trim(),
      organization: form.organization.trim(),
      email: form.email.trim(),
    };
    setForm(payload);

    const clientErrors = validateForm(payload);
    if (Object.keys(clientErrors).length > 0) {
      setTouched({
        full_name: true,
        organization: true,
        email: true,
        sector: true,
        consent_accepted: true,
      });
      setErrors(clientErrors);
      setStatusType('error');
      setStatusMessage(t.demo.validationError);
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      const res = await submitPocRequest(payload);
      setStatusType('success');
      setStatusMessage(res.message || t.demo.successDefault);
      setForm(initialForm);
      setTouched({});
    } catch (err) {
      setStatusType('error');
      if (err.response?.status === 422 && err.response?.data?.errors) {
        setErrors(err.response.data.errors);
        setStatusMessage(t.demo.validationError);
      } else {
        setStatusMessage(t.demo.networkError);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const trimmedEmail = form.email.trim();
  const emailIsValid = Boolean(trimmedEmail) && isValidEmailFormat(trimmedEmail) && !errors.email;
  const isFormComplete =
    Boolean(form.full_name.trim()) &&
    Boolean(form.organization.trim()) &&
    emailIsValid &&
    ['police', 'health', 'cyber'].includes(form.sector) &&
    Boolean(form.consent_accepted);

  return (
    <section id="demo" className="relative overflow-hidden bg-uteh-dark px-6 py-24 text-white">
      <svg
        width="420"
        height="420"
        viewBox="0 0 420 420"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[160px] -left-[140px] opacity-30"
      >
        <path
          d="M210 20 L375 115 L375 305 L210 400 L45 305 L45 115 Z"
          fill="none"
          stroke="#D71920"
          strokeWidth="2"
        />
      </svg>

      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-10">
        <div className="max-w-[780px]">
          <h2 className="m-0 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-[44px]">
            {t.demo.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-[20px] border border-[#2A2A2E] bg-uteh-darkCard p-9">
            <h3 className="m-0 text-2xl font-bold">{t.demo.tourTitle}</h3>
            <p className="m-0 flex-1 text-base leading-[1.65] text-zinc-300">{t.demo.tourDesc}</p>
            <button
              type="button"
              onClick={() => setTourOpen(true)}
              className="self-start rounded-full border-[1.5px] border-white px-[22px] py-[13px] text-[15px] font-bold text-white transition hover:bg-white/10"
            >
              {t.demo.tourBtn}
            </button>
          </div>

          <div className="flex flex-col gap-4 rounded-[20px] bg-white p-9 text-uteh-dark">
            <h3 className="m-0 text-2xl font-bold">{t.demo.formTitle}</h3>
            <p className="m-0 text-base leading-[1.65] text-uteh-muted">{t.demo.formDesc}</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                  <span>
                    {t.demo.fullName} <span className="text-uteh-red">*</span>
                  </span>
                  <input
                    id="poc-full-name"
                    type="text"
                    name="full_name"
                    autoComplete="name"
                    value={form.full_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.full_name)}
                    aria-describedby={errors.full_name ? 'poc-full-name-error' : undefined}
                    className={`h-11 rounded-[10px] border px-3 text-[15px] font-normal outline-none transition ${
                      errors.full_name
                        ? 'border-uteh-red bg-red-50/40 focus:border-uteh-red'
                        : 'border-zinc-300 focus:border-uteh-red'
                    }`}
                  />
                  {errors.full_name && (
                    <span id="poc-full-name-error" className="text-xs font-medium text-uteh-red">
                      {errors.full_name[0]}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                  <span>
                    {t.demo.organization} <span className="text-uteh-red">*</span>
                  </span>
                  <input
                    id="poc-organization"
                    type="text"
                    name="organization"
                    autoComplete="organization"
                    value={form.organization}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.organization)}
                    aria-describedby={errors.organization ? 'poc-organization-error' : undefined}
                    className={`h-11 rounded-[10px] border px-3 text-[15px] font-normal outline-none transition ${
                      errors.organization
                        ? 'border-uteh-red bg-red-50/40 focus:border-uteh-red'
                        : 'border-zinc-300 focus:border-uteh-red'
                    }`}
                  />
                  {errors.organization && (
                    <span id="poc-organization-error" className="text-xs font-medium text-uteh-red">
                      {errors.organization[0]}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                  <span>
                    {t.demo.email} <span className="text-uteh-red">*</span>
                  </span>
                  <input
                    id="poc-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder={t.demo.emailPlaceholder}
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'poc-email-error' : emailIsValid ? 'poc-email-valid' : undefined
                    }
                    className={`h-11 rounded-[10px] border px-3 text-[15px] font-normal outline-none transition ${
                      errors.email
                        ? 'border-uteh-red bg-red-50/40 focus:border-uteh-red'
                        : emailIsValid
                          ? 'border-emerald-500 bg-emerald-50/30 focus:border-emerald-600'
                          : 'border-zinc-300 focus:border-uteh-red'
                    }`}
                  />
                  {errors.email ? (
                    <span id="poc-email-error" className="text-xs font-medium text-uteh-red">
                      {errors.email[0]}
                    </span>
                  ) : emailIsValid ? (
                    <span id="poc-email-valid" className="text-xs font-medium text-emerald-700">
                      ✓ {t.demo.emailValid}
                    </span>
                  ) : null}
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                  {t.demo.sector}
                  <select
                    name="sector"
                    value={form.sector}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.sector)}
                    className={`h-11 rounded-[10px] border bg-white px-3 text-[15px] font-normal outline-none transition ${
                      errors.sector
                        ? 'border-uteh-red focus:border-uteh-red'
                        : 'border-zinc-300 focus:border-uteh-red'
                    }`}
                  >
                    <option value="police">{t.demo.sectors.police}</option>
                    <option value="health">{t.demo.sectors.health}</option>
                    <option value="cyber">{t.demo.sectors.cyber}</option>
                  </select>
                  {errors.sector && (
                    <span className="text-xs font-medium text-uteh-red">{errors.sector[0]}</span>
                  )}
                </label>
              </div>

              <div className="flex flex-col gap-1">
                <label className="flex items-start gap-2.5 text-[13px] leading-normal text-uteh-muted">
                  <input
                    type="checkbox"
                    name="consent_accepted"
                    checked={form.consent_accepted}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.consent_accepted)}
                    className="mt-0.5 h-[18px] w-[18px] accent-uteh-red"
                  />
                  <span>{t.demo.consent}</span>
                </label>
                {errors.consent_accepted && (
                  <span className="text-xs font-medium text-uteh-red">
                    {errors.consent_accepted[0]}
                  </span>
                )}
              </div>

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

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting || !isFormComplete}
                  className="self-start rounded-full bg-uteh-red px-[26px] py-[15px] text-[15px] font-bold text-white transition hover:bg-[#b8141a] disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:text-zinc-500"
                >
                  {submitting ? t.demo.submitting : t.demo.submit}
                </button>
                {!isFormComplete && !submitting && (
                  <span className="text-xs font-medium text-uteh-muted">
                    {lang === 'en'
                      ? 'Please complete all required fields (*) and accept the policy to submit.'
                      : 'Vui lòng nhập đủ thông tin (*), email đúng định dạng và tích đồng ý để gửi.'}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
      <DemoTourModal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
        onSelectSector={(sector) => setForm((prev) => ({ ...prev, sector }))}
        lang={lang}
      />
    </section>
  );
}
