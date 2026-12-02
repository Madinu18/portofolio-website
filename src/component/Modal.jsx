"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  XMarkIcon,
  EnvelopeIcon,
  UserIcon,
  ChatBubbleOvalLeftEllipsisIcon,
} from "@heroicons/react/24/solid";

const FALLBACK_WHATSAPP = "6282263036914";
const FALLBACK_LINKEDIN = "https://www.linkedin.com/in/madinurhidayat/";

const CHANNEL_LINK =
  "group flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3 text-left transition-all duration-300 hover:-translate-y-0.5";

const Modal = ({ closeModal, site }) => {
  const [mounted, setMounted] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  const whatsappNumber =
    String(site?.whatsapp || FALLBACK_WHATSAPP).replace(/\D/g, "") ||
    FALLBACK_WHATSAPP;
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Halo Adi, saya ingin menghubungi Anda."
  )}`;
  const linkedinHref = site?.linkedin || FALLBACK_LINKEDIN;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = {};

    formData.forEach((value, key) => {
      data[key] = value;
    });

    try {
      const response = await fetch("https://formspree.io/f/mnqeqyoe", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        setIsFailed(true);
      }
    } catch (error) {
      console.error("Terjadi kesalahan:", error);
      setIsFailed(true);
    }
  };

  const handleModalClose = () => {
    setIsSuccess(false);
    setIsFailed(false);
    closeModal();
  };

  if (!mounted) {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleModalClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-2xl"
      >
        <div className="relative border-b border-[var(--border)] bg-[var(--accent-soft)] px-6 py-5 sm:px-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
            Get in touch
          </p>
          <h2
            id="contact-modal-title"
            className="mt-1 pr-12 text-2xl font-bold text-[var(--text)] sm:text-3xl"
          >
            Contact Me
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[var(--body)]">
            Choose a channel, or send an email below.
          </p>

          <button
            type="button"
            onClick={handleModalClose}
            aria-label="Close contact form"
            className="absolute right-4 top-4 rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--body)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-5 sm:px-8 sm:py-6">
          <div className="grid gap-2 sm:grid-cols-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${CHANNEL_LINK} hover:border-[#25D366]/60 hover:bg-[#25D366]/10`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                <ChatBubbleOvalLeftEllipsisIcon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-[var(--text)]">
                  WhatsApp
                </span>
                <span className="block truncate text-xs text-[var(--body)]">
                  Chat directly
                </span>
              </span>
            </a>

            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${CHANNEL_LINK} hover:border-[#0A66C2]/60 hover:bg-[#0A66C2]/10`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0A66C2] text-white">
                <span className="text-base font-black leading-none">in</span>
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-[var(--text)]">
                  LinkedIn
                </span>
                <span className="block truncate text-xs text-[var(--body)]">
                  Connect with me
                </span>
              </span>
            </a>
          </div>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[var(--border)]" />
            <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--body)]">
              or send an email
            </span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          {isSuccess && (
            <div
              role="status"
              className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-5 text-center"
            >
              <h3 className="text-lg font-bold text-[var(--accent)]">
                Message sent
              </h3>
              <p className="mt-1 text-sm text-[var(--body)]">
                Thanks for reaching out. I&apos;ll get back to you soon.
              </p>
              <button
                type="button"
                onClick={handleModalClose}
                className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-bold text-[#0b0d0b] transition-opacity hover:opacity-90"
              >
                Close
              </button>
            </div>
          )}

          {isFailed && (
            <div
              role="alert"
              className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-center"
            >
              <h3 className="text-lg font-bold text-red-500">
                Failed to send
              </h3>
              <p className="mt-1 text-sm text-[var(--body)]">
                Something went wrong. Please try again.
              </p>
              <button
                type="button"
                onClick={() => setIsFailed(false)}
                className="mt-4 rounded-full border border-[var(--border)] px-5 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
              >
                Try again
              </button>
            </div>
          )}

          {!isSuccess && !isFailed && (
            <form onSubmit={handleSubmit}>
              <div className="mb-2 relative">
                <UserIcon className="absolute left-2 top-1/2 h-6 w-6 -translate-y-1/2 text-[var(--body)]" />
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] py-2 pl-10 pr-2 text-[var(--text)] outline-none transition-colors placeholder:text-[var(--body)]/60 focus:border-[var(--accent)]"
                  placeholder="Name"
                />
              </div>

              <div className="mb-2 relative">
                <EnvelopeIcon className="absolute left-2 top-1/2 h-6 w-6 -translate-y-1/2 text-[var(--body)]" />
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] py-2 pl-10 pr-2 text-[var(--text)] outline-none transition-colors placeholder:text-[var(--body)]/60 focus:border-[var(--accent)]"
                  placeholder="Email"
                />
              </div>

              <div className="mb-4 relative">
                <textarea
                  name="message"
                  rows="4"
                  required
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] py-2 pl-5 pr-2 text-[var(--text)] outline-none transition-colors placeholder:text-[var(--body)]/60 focus:border-[var(--accent)]"
                  placeholder="Message"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[var(--accent)] p-3 font-bold text-[#0b0d0b] transition-opacity hover:opacity-90"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;
