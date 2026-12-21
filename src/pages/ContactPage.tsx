import { useState, useRef } from 'react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order & Shipping Support');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    setTopic('Order & Shipping Support');
  };

  return (
    <section className="flex-1 py-section lg:py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Contact Info */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <span className="font-label text-label-md text-on-surface-variant uppercase tracking-widest">
            Get in Touch
          </span>
          <h1 className="font-display text-display-md text-on-surface text-balance">
            We’d love to hear from you.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Questions about an online order, wholesale beans, or private café tastings? Send us a
            note and our team will reply within one business day.
          </p>

          <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
                Customer Support
              </span>
              <a
                href="mailto:hello@solecoffee.com"
                className="font-title text-title-md text-on-surface hover:text-secondary"
              >
                hello@solecoffee.com
              </a>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
                Flagship Café
              </span>
              <span className="font-body text-body-md text-on-surface">
                214 Rue Saint-Honoré · Daily 7:30 AM – 6:00 PM
              </span>
            </div>
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => {
                  setTopic('Café & Private Events');
                  formRef.current?.querySelector('input')?.focus();
                }}
                className="font-label text-label-md text-on-surface underline underline-offset-4 hover:text-on-surface-variant cursor-pointer"
              >
                Instagram
              </button>
              <button
                type="button"
                onClick={() => {
                  setTopic('Coffee Beans & Brewing Advice');
                  formRef.current?.querySelector('input')?.focus();
                }}
                className="font-label text-label-md text-on-surface underline underline-offset-4 hover:text-on-surface-variant cursor-pointer"
              >
                Pinterest
              </button>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-xl">
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Full Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Camille Laurent"
                  className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Email Address</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="camille@example.com"
                  className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">Topic</span>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
              >
                <option>Order &amp; Shipping Support</option>
                <option>Coffee Beans &amp; Brewing Advice</option>
                <option>Café &amp; Private Events</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">Message</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="How can we help?"
                className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-secondary cursor-pointer whitespace-nowrap"
              >
                Send Message
              </button>
              {submitted && (
                <p
                  role="status"
                  className="font-body text-body-sm text-on-surface-variant animate-fade-in"
                >
                  Thank you. Your note has been sent to SŌLÉ.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
