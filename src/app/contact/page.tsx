'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle',
  );

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch('https://formspree.io/f/xkopllbo', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-6 pt-36 pb-24">
      <p className="font-body text-(--cyan-accessible) text-sm font-medium tracking-widest uppercase mb-4">
        Contact
      </p>
      <h1 className="font-display font-bold text-4xl md:text-5xl text-(--text-primary) mb-4">
        Let&apos;s talk.
      </h1>
      <p className="font-body text-(--text-secondary) text-lg mb-12">
        Whether you&apos;re thinking about a role, a project, or just want to
        connect — I&apos;d love to hear from you.
      </p>

      {status === 'sent' ? (
        <div className="rounded-2xl border border-brand-cyan/30 bg-brand-cyan/5 p-8 text-center">
          <p className="font-display font-bold text-xl text-(--cyan-accessible) mb-2">
            Message sent!
          </p>
          <p className="font-body text-(--text-secondary)">
            I&apos;ll get back to you soon.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {[
            {
              id: 'name',
              label: 'Name',
              type: 'text',
              placeholder: 'Your name',
            },
            {
              id: 'email',
              label: 'Email',
              type: 'email',
              placeholder: 'your@email.com',
            },
          ].map((field) => (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="block font-body text-sm font-medium text-(--text-secondary) mb-2"
              >
                {field.label}
              </label>
              <input
                id={field.id}
                name={field.id}
                type={field.type}
                placeholder={field.placeholder}
                required
                className="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--surface) text-(--text-primary) font-body text-sm placeholder:text-(--text-muted) focus:outline-none focus:border-brand-orange transition-colors"
              />
            </div>
          ))}
          <div>
            <label
              htmlFor="message"
              className="block font-body text-sm font-medium text-(--text-secondary) mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="What's on your mind?"
              required
              className="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--surface) text-(--text-primary) font-body text-sm placeholder:text-(--text-muted) focus:outline-none focus:border-brand-orange transition-colors resize-none"
            />
          </div>

          {status === 'error' && (
            <p className="font-body text-sm text-red-400">
              Something went wrong. Please try again or email me directly.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange text-white font-body font-semibold text-sm hover:bg-brand-orange/90 disabled:opacity-50 transition-colors"
          >
            <Send size={16} />
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>
        </form>
      )}

      <div className="mt-12 pt-8 border-t border-(--border)">
        <p className="font-body text-sm text-(--text-muted) mb-4">
          Or reach me directly:
        </p>
        <div className="flex flex-col gap-2">
          <a
            href="mailto:chris.diorio12@gmail.com"
            className="font-body text-sm text-brand-orange hover:underline"
          >
            chris.diorio12@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/cdiorio"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm text-brand-orange hover:underline"
          >
            linkedin.com/in/cdiorio
          </a>
        </div>
      </div>
    </div>
  );
}
