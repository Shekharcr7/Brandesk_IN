import { Info, Send } from 'lucide-react';
import { ALL_SERVICE_NAMES } from '../data/services';
import { DEMO_FORM_NOTICE } from '../data/company';

export default function InquiryForm({
  defaultService = '',
  title = 'Send an Inquiry',
  subtitle = 'Preview of the inquiry workflow for this redesign concept.',
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
      {title && (
        <div className="mb-5">
          <h3 className="font-display text-2xl font-bold text-[#0F172A]">{title}</h3>
          {subtitle && <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>}
        </div>
      )}

      <div
        role="note"
        className="mb-6 flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4 text-slate-700"
      >
        <Info className="w-5 h-5 text-[#006DB6] shrink-0 mt-0.5" />
        <p className="text-sm leading-relaxed">{DEMO_FORM_NOTICE}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="inq-name" className="block text-sm font-medium text-slate-700 mb-1.5">
              Your Name
            </label>
            <input
              id="inq-name"
              type="text"
              disabled
              placeholder="Disabled in portfolio demo"
              className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
            />
          </div>

          <div>
            <label htmlFor="inq-email" className="block text-sm font-medium text-slate-700 mb-1.5">
              Email Address
            </label>
            <input
              id="inq-email"
              type="email"
              disabled
              placeholder="Disabled in portfolio demo"
              className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="inq-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
              Phone / WhatsApp
            </label>
            <input
              id="inq-phone"
              type="tel"
              disabled
              placeholder="Disabled in portfolio demo"
              className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
            />
          </div>

          <div>
            <label htmlFor="inq-service" className="block text-sm font-medium text-slate-700 mb-1.5">
              Service Needed
            </label>
            <select
              id="inq-service"
              disabled
              defaultValue={defaultService || ''}
              className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
            >
              <option value="">Choose a service...</option>
              {ALL_SERVICE_NAMES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
              <option value="Multiple Services / Full Branding Package">
                Multiple Services / Full Branding Package
              </option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="inq-message" className="block text-sm font-medium text-slate-700 mb-1.5">
            Project Brief
          </label>
          <textarea
            id="inq-message"
            rows={4}
            disabled
            placeholder="Form submissions are disabled in this independent demonstration."
            className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed resize-none"
          />
        </div>

        <button
          type="submit"
          disabled
          aria-disabled="true"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-slate-300 px-7 py-3 text-sm font-semibold text-slate-600 cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
          Submissions Disabled (Demo)
        </button>
      </form>
    </div>
  );
}
