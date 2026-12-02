"use client";

import { useEffect, useState } from "react";
import {
  XMarkIcon,
  EnvelopeIcon,
  UserIcon,
  ChatBubbleOvalLeftEllipsisIcon,
} from "@heroicons/react/24/solid";

const FALLBACK_WHATSAPP = "6282263036914";
const FALLBACK_LINKEDIN = "https://www.linkedin.com/in/madinurhidayat/";

const Modal = ({ closeModal, site }) => {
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
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-6 py-8"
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
        className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-[var(--text)] shadow-2xl"
      >
        <button
          type="button"
          onClick={handleModalClose}
          aria-label="Close contact form"
          className="absolute right-4 top-4 text-[var(--body)] transition-colors hover:text-[var(--text)]"
        >
          <XMarkIcon className="h-10 w-10" />
        </button>

        <h2
          id="contact-modal-title"
          className="pr-12 text-2xl font-semibold text-[var(--text)]"
        >
          Contact Me
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
          Reach me directly, or send an email below.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#0b1f12] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
          >
            <ChatBubbleOvalLeftEllipsisIcon className="h-5 w-5" />
            WhatsApp
          </a>
          <a
            href={linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A66C2] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-[3px] bg-white text-[11px] font-black leading-none text-[#0A66C2]">
              in
            </span>
            LinkedIn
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
          <div role="status">
            <h3 className="text-xl font-bold text-[var(--accent)]">Success</h3>
            <p className="mt-2 text-sm text-[var(--body)]">
              Your message has been sent.
            </p>
          </div>
        )}

        {isFailed && (
          <div role="alert">
            <h3 className="text-xl font-bold text-red-500">Failed</h3>
            <p className="mt-2 text-sm text-[var(--body)]">
              Failed to send your message.
            </p>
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
  );
};

export default Modal;
