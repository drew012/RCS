import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Send,
  AlertTriangle,
} from 'lucide-react';

export function ContactHelpdesk() {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageText.trim()) {
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/aniwernm12347@gmail.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `BJMP RCS Inquiry from ${senderName.trim()}`,
            _replyto: senderEmail.trim(),
            _template: 'table',
            _captcha: 'false',
            Sender_Name_and_Unit: senderName.trim(),
            Reply_Email: senderEmail.trim(),
            Message: messageText.trim(),
          }),
        }
      );

      const result = await response.json();
      if (response.ok && (result.success === 'true' || result.success === true)) {
        setStatus({
          type: 'success',
          message:
            'Your message has been delivered to the BJMP NCR Regional Chaplaincy Office.',
        });
        setSenderName('');
        setSenderEmail('');
        setMessageText('');
      } else {
        throw new Error(result.message || 'Unable to send email at this time.');
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Network error while sending.';
      setStatus({
        type: 'error',
        message: `Could not transmit automatically (${msg}). You may email aniwernm12347@gmail.com directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-[#F8F7F4]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="pb-8 border-b border-[#E4E1DA]">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6D1F]">
            Regional Helpdesk
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
            Coordinate With the Chaplaincy Office
          </h2>
          <p className="mt-2 text-sm text-[#4B5563] max-w-xl">
            Reach out for report verification, pastoral facilitation requests,
            or compliance guidance across all NCR units.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Directory Panel */}
          <aside className="lg:col-span-5 bg-[#0B1F3A] text-white rounded-lg p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-[#E6C782]">
                BJMP · National Capital Region
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                Regional Chaplaincy Section Office
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                Official administrative and pastoral coordination desk serving
                uniformed personnel, accredited religious volunteers, and jail
                unit chaplains.
              </p>

              <dl className="mt-8 space-y-5 border-t border-white/15 pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#E6C782] mt-1 shrink-0" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Headquarters Address
                    </dt>
                    <dd className="mt-0.5 text-white/95 leading-relaxed">
                      BJMP National Capital Region Office, Camp Bagong Diwa,
                      Bicutan, Taguig City
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#E6C782] mt-1 shrink-0" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Official Correspondence
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href="mailto:aniwernm12347@gmail.com"
                        className="text-white hover:text-[#E6C782] underline underline-offset-4 transition-colors"
                      >
                        aniwernm12347@gmail.com
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#E6C782] mt-1 shrink-0" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Office Hours
                    </dt>
                    <dd className="mt-0.5 text-white/95">
                      Monday – Friday · 8:00 AM – 5:00 PM (PST)
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <p className="mt-8 pt-5 border-t border-white/15 text-xs text-[#94A3B8]">
              Urgent pastoral crisis or bereavement coordination requests are
              prioritized through the Duty Officer desk.
            </p>
          </aside>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 bg-white border border-[#E4E1DA] rounded-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-[#111827] mb-1.5"
                >
                  Full Name, Rank &amp; Unit Designation
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g., JO1 DELA CRUZ, JUAN A. (Taguig City Jail)"
                  className="w-full px-4 py-2.5 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md text-[#111827] placeholder:text-[#6B7280] focus:bg-white focus:border-[#0F3D7A] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[#111827] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@bjmp.gov.ph"
                  className="w-full px-4 py-2.5 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md text-[#111827] placeholder:text-[#6B7280] focus:bg-white focus:border-[#0F3D7A] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#111827] mb-1.5"
                >
                  Message or Report Inquiry
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="State your inquiry, facility name, and reporting period if applicable..."
                  className="w-full px-4 py-2.5 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md text-[#111827] placeholder:text-[#6B7280] focus:bg-white focus:border-[#0F3D7A] focus:outline-none transition-colors resize-y"
                />
              </div>

              {status && (
                <div
                  role="alert"
                  className={`flex items-start gap-2.5 p-3.5 rounded-md border text-xs font-medium ${
                    status.type === 'success'
                      ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]'
                      : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#0F3D7A] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
