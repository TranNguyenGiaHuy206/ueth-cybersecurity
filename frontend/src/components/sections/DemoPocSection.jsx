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

export default function DemoPocSection({ lang, t, preferredSector, currentUser }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState(''); // 'success' | 'error'
  const [submitting, setSubmitting] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  useEffect(() => {
    if (preferredSector) {
      setForm((prev) => ({ ...prev, sector: preferredSector }));
    }
  }, [preferredSector]);

  useEffect(() => {
    if (currentUser && currentUser.role === 'customer') {
      setForm((prev) => ({
        ...prev,
        full_name: currentUser.name || '',
        organization: currentUser.organization || '',
        email: currentUser.email || '',
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        full_name: '',
        organization: '',
        email: '',
      }));
    }
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    setStatusMessage('');
    setStatusType('');

    try {
      const res = await submitPocRequest(form);
      setStatusType('success');
      setStatusMessage(res.message || t.demo.successDefault);
      setForm(initialForm);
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
                  {t.demo.fullName}
                  <input
                    id="poc-full-name"
                    type="text"
                    name="full_name"
                    autoComplete="name"
                    value={form.full_name}
                    onChange={handleChange}
                    className="h-11 rounded-[10px] border border-zinc-300 px-3 text-[15px] font-normal outline-none focus:border-uteh-red"
                  />
                  {errors.full_name && (
                    <span className="text-xs font-medium text-uteh-red">{errors.full_name[0]}</span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                  {t.demo.organization}
                  <input
                    id="poc-organization"
                    type="text"
                    name="organization"
                    autoComplete="organization"
                    value={form.organization}
                    onChange={handleChange}
                    className="h-11 rounded-[10px] border border-zinc-300 px-3 text-[15px] font-normal outline-none focus:border-uteh-red"
                  />
                  {errors.organization && (
                    <span className="text-xs font-medium text-uteh-red">{errors.organization[0]}</span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                  {t.demo.email}
                  <input
                    id="poc-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    className="h-11 rounded-[10px] border border-zinc-300 px-3 text-[15px] font-normal outline-none focus:border-uteh-red"
                  />
                  {errors.email && (
                    <span className="text-xs font-medium text-uteh-red">{errors.email[0]}</span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                  {t.demo.sector}
                  <select
                    name="sector"
                    value={form.sector}
                    onChange={handleChange}
                    className="h-11 rounded-[10px] border border-zinc-300 bg-white px-3 text-[15px] font-normal outline-none focus:border-uteh-red"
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

              <button
                type="submit"
                disabled={submitting}
                className="self-start rounded-full bg-uteh-red px-[26px] py-[15px] text-[15px] font-bold text-white transition hover:bg-[#b8141a] disabled:opacity-60"
              >
                {submitting ? t.demo.submitting : t.demo.submit}
              </button>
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
