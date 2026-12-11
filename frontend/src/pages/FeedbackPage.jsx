import { useState } from 'react';
import { Star, Info, Send } from 'lucide-react';
import SEO from '../components/SEO';
import { RevealSection } from '../components/MotionPrimitives';

export default function FeedbackPage() {
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <SEO
        title="Feedback Demo"
        description="Client feedback UI demonstration for the Brandesk Website Redesign Concept."
      />

      <section className="pt-14 pb-20 sm:pt-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A36]">
              Feedback Layout (Demo Showcase)
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0F172A] mt-3">
              We Value Your Feedback
            </h1>
            <p className="mt-3 text-base text-slate-600">
              UI demonstration of the client feedback flow for this redesign concept.
            </p>
          </RevealSection>

          <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 shadow-sm">
            <div
              role="note"
              className="mb-6 flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4 text-slate-700"
            >
              <Info className="w-5 h-5 text-[#006DB6] shrink-0 mt-0.5" />
              <p className="text-sm leading-relaxed">
                This is a demonstration website. Feedback submissions are currently disabled.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fb-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    disabled
                    placeholder="Disabled in portfolio demo"
                    className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="fb-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="fb-email"
                    type="email"
                    disabled
                    placeholder="Disabled in portfolio demo"
                    className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-700 mb-2">
                  Experience Rating Preview
                </span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      aria-label={`Preview rating ${num} out of 5`}
                      className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer transition"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          num <= rating
                            ? 'fill-[#FF5A36] text-[#FF5A36]'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="fb-service" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Service Used
                </label>
                <input
                  id="fb-service"
                  type="text"
                  disabled
                  placeholder="Disabled in portfolio demo"
                  className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                />
              </div>

              <div>
                <label htmlFor="fb-comments" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Your Comments
                </label>
                <textarea
                  id="fb-comments"
                  rows={4}
                  disabled
                  placeholder="Feedback submissions are disabled in this independent demonstration."
                  className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed resize-none"
                />
              </div>

              <button
                type="submit"
                disabled
                aria-disabled="true"
                className="inline-flex items-center gap-2 rounded-full bg-slate-300 px-7 py-3 text-sm font-semibold text-slate-600 cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                Submissions Disabled (Demo)
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
