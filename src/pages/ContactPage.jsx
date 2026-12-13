import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import FloatingPanel from '../components/FloatingPanel';
import PageTransition from '../components/PageTransition';
import { FIRM_INFO } from '../data/firmData';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const cleanPhone = values.phone.replace(/[\s()-]/g, '');
  if (!cleanPhone || !/^\+?\d{7,15}$/.test(cleanPhone)) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }
  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject for your inquiry.';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please share a brief summary of your matter (at least 15 characters).';
  }
  return errors;
}

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'validated' | 'error'
  const [submittedSnapshot, setSubmittedSnapshot] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState('error');
      return;
    }

    setErrors({});
    setSubmittedSnapshot({ ...formData });
    setSubmitState('validated');
  };

  const buildWhatsAppInquiryUrl = () => {
    const payload = submittedSnapshot || formData;
    const text = [
      `Hello B.O Akuta & Co,`,
      `Name: ${payload.name}`,
      `Phone: ${payload.phone}`,
      `Email: ${payload.email}`,
      `Subject: ${payload.subject}`,
      `Inquiry: ${payload.message}`,
    ].join('\n');
    return `${FIRM_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  return (
    <PageTransition>
      <div className="space-y-6 sm:space-y-8 py-6">
        {/* Contact Header + Direct Channels + Consultation Form */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Left Column: Direct Office Information */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm font-medium text-[#77828B]">
                    Contact Our Firm
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#101D25]">
                    Speak With {FIRM_INFO.name}.
                  </h1>
                  <p className="text-sm sm:text-base text-[#77828B] leading-relaxed">
                    Arrange a confidential in-person consultation in Asaba or a remote legal
                    advisory session. Reach us directly by telephone, WhatsApp, or prepare your
                    consultation request using the form.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="rounded-[20px] bg-[#EDF5FA] p-6 space-y-4 border border-[#101D25]/5">
                    <div className="flex items-start gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#101D25] text-white">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#77828B]">
                          Office Location
                        </p>
                        <p className="mt-0.5 font-display text-base font-semibold text-[#101D25]">
                          {FIRM_INFO.location}
                        </p>
                        <p className="mt-1 text-xs text-[#77828B]">{FIRM_INFO.officeNote}</p>
                      </div>
                    </div>

                    <div className="border-t border-[#101D25]/10 pt-4 flex items-start gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#101D25] text-white">
                        <Phone className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#77828B]">
                          Direct Telephone
                        </p>
                        <a
                          href={`tel:${FIRM_INFO.phoneRaw}`}
                          className="mt-0.5 block font-display text-lg font-semibold text-[#101D25] hover:underline tabular-nums"
                        >
                          {FIRM_INFO.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Click-to-Call and WhatsApp Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={`tel:${FIRM_INFO.phoneRaw}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#101D25] px-5 py-3.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1B2F3C]"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call Firm Now</span>
                    </a>
                    <a
                      href={FIRM_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EDF5FA] px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#101D25] border border-[#101D25]/10 transition-colors hover:bg-[#DDECF7]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Contact</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Consultation Request Form */}
              <div className="lg:col-span-7">
                <div className="rounded-[24px] bg-[#EDF5FA]/65 p-6 sm:p-8 lg:p-10 border border-[#101D25]/5">
                  <h2 className="font-display text-2xl font-semibold text-[#101D25]">
                    Consultation Request Form
                  </h2>
                  <p className="mt-1.5 text-sm text-[#77828B]">
                    Complete the fields below to prepare and submit your consultation inquiry.
                  </p>

                  {submitState === 'error' && (
                    <div
                      role="alert"
                      className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                      <span>Please review the highlighted fields before continuing.</span>
                    </div>
                  )}

                  {submitState === 'validated' && submittedSnapshot ? (
                    <div
                      role="status"
                      className="mt-6 space-y-5 rounded-2xl border border-[#101D25]/15 bg-white p-6"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#101D25]" />
                        <div className="space-y-1.5">
                          <h3 className="font-display text-lg font-semibold text-[#101D25]">
                            Inquiry Validated (No Server Email Configured)
                          </h3>
                          <p className="text-sm text-[#77828B] leading-relaxed">
                            Thank you, <span className="font-medium text-[#17232B]">{submittedSnapshot.name}</span>.
                            Because this website is running without a connected backend mail service,
                            your form was not transmitted automatically over email. Send your
                            prepared details directly via WhatsApp or call our office now:
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={buildWhatsAppInquiryUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#101D25] px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#1B2F3C] transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Send Inquiry via WhatsApp</span>
                        </a>
                        <a
                          href={`tel:${FIRM_INFO.phoneRaw}`}
                          className="inline-flex items-center gap-2 rounded-full bg-[#EDF5FA] px-5 py-3 text-xs sm:text-sm font-semibold text-[#101D25] hover:bg-[#DDECF7] transition-colors"
                        >
                          <Phone className="h-4 w-4" />
                          <span>Call {FIRM_INFO.phoneDisplay}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setFormData(INITIAL_FORM);
                            setSubmittedSnapshot(null);
                            setSubmitState('idle');
                          }}
                          className="text-xs font-semibold text-[#77828B] hover:text-[#101D25] underline underline-offset-4 px-2 py-2"
                        >
                          Edit or Clear Form
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-xs font-semibold text-[#17232B] mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            aria-invalid={Boolean(errors.name)}
                            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#17232B] placeholder:text-[#77828B]/70 focus:outline-none transition-colors ${
                              errors.name
                                ? 'border-red-400 focus:border-red-600'
                                : 'border-slate-200 focus:border-[#101D25]'
                            }`}
                          />
                          {errors.name && (
                            <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-xs font-semibold text-[#17232B] mb-1.5"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+234 800 000 0000"
                            aria-invalid={Boolean(errors.phone)}
                            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#17232B] placeholder:text-[#77828B]/70 focus:outline-none transition-colors ${
                              errors.phone
                                ? 'border-red-400 focus:border-red-600'
                                : 'border-slate-200 focus:border-[#101D25]'
                            }`}
                          />
                          {errors.phone && (
                            <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-semibold text-[#17232B] mb-1.5"
                          >
                            Email Address *
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            aria-invalid={Boolean(errors.email)}
                            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#17232B] placeholder:text-[#77828B]/70 focus:outline-none transition-colors ${
                              errors.email
                                ? 'border-red-400 focus:border-red-600'
                                : 'border-slate-200 focus:border-[#101D25]'
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="subject"
                            className="block text-xs font-semibold text-[#17232B] mb-1.5"
                          >
                            Subject / Legal Matter *
                          </label>
                          <input
                            id="subject"
                            name="subject"
                            type="text"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="e.g., Property Title Review"
                            aria-invalid={Boolean(errors.subject)}
                            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#17232B] placeholder:text-[#77828B]/70 focus:outline-none transition-colors ${
                              errors.subject
                                ? 'border-red-400 focus:border-red-600'
                                : 'border-slate-200 focus:border-[#101D25]'
                            }`}
                          />
                          {errors.subject && (
                            <p className="mt-1 text-xs text-red-700">{errors.subject}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-semibold text-[#17232B] mb-1.5"
                        >
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Briefly describe your legal question or consultation request..."
                          aria-invalid={Boolean(errors.message)}
                          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#17232B] placeholder:text-[#77828B]/70 focus:outline-none transition-colors resize-y ${
                            errors.message
                              ? 'border-red-400 focus:border-red-600'
                              : 'border-slate-200 focus:border-[#101D25]'
                          }`}
                        />
                        {errors.message && (
                          <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                        )}
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-xs text-[#77828B]">
                          All consultations are treated with strict confidentiality.
                        </p>
                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#101D25] px-7 py-3.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1B2F3C] shrink-0"
                        >
                          <Send className="h-4 w-4" />
                          <span>Prepare Request</span>
                        </motion.button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </FloatingPanel>

        {/* Google Maps Section — Asaba, Delta State */}
        <FloatingPanel variant="white">
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 px-2">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#101D25]">
                  Location: Asaba, Delta State, Nigeria
                </h2>
                <p className="mt-1 text-sm text-[#77828B]">
                  Serving clients across Asaba, Delta State, and remotely throughout Nigeria.
                </p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Asaba,+Delta+State,+Nigeria"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#EDF5FA] px-5 py-2.5 text-xs font-semibold text-[#101D25] hover:bg-[#DDECF7] transition-colors shrink-0"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-[#EDF5FA]">
              <iframe
                title="Google Map of Asaba, Delta State, Nigeria"
                src="https://www.google.com/maps?q=Asaba,Delta+State,Nigeria&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] sm:h-[420px] w-full border-0"
              />
            </div>
          </div>
        </FloatingPanel>
      </div>
    </PageTransition>
  );
}
