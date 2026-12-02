"use client";

import { useEffect, useState } from "react";
import { XMarkIcon, EnvelopeIcon, UserIcon } from "@heroicons/react/24/solid";

const Modal = ({ closeModal }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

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
        className="relative w-full max-w-md rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-[var(--text)] shadow-2xl"
      >
        <button
          type="button"
          onClick={handleModalClose}
          aria-label="Close contact form"
          className="absolute right-4 top-4 text-[var(--body)] transition-colors hover:text-[var(--text)]"
        >
          <XMarkIcon className="h-10 w-10" />
        </button>

        {isSuccess && (
          <>
            <h2 className="mb-4 text-2xl font-bold text-[var(--accent)]">
              Success
            </h2>
            <p className="text-[var(--body)]">Your message has been sent.</p>
          </>
        )}

        {isFailed && (
          <>
            <h2 className="mb-4 text-2xl font-bold text-red-500">Failed</h2>
            <p className="text-[var(--body)]">Failed to send your message.</p>
          </>
        )}

        {!isSuccess && !isFailed && (
          <>
            <h2
              id="contact-modal-title"
              className="mb-4 text-2xl font-semibold text-[var(--text)]"
            >
              Contact Me
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="relative mb-2">
                <UserIcon className="absolute left-2 top-1/2 h-6 w-6 -translate-y-1/2 text-[var(--body)]" />
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] py-2 pl-10 pr-2 text-[var(--text)] outline-none transition-colors placeholder:text-[var(--body)]/60 focus:border-[var(--accent)]"
                  placeholder="Name"
                />
              </div>

              <div className="relative mb-2">
                <EnvelopeIcon className="absolute left-2 top-1/2 h-6 w-6 -translate-y-1/2 text-[var(--body)]" />
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] py-2 pl-10 pr-2 text-[var(--text)] outline-none transition-colors placeholder:text-[var(--body)]/60 focus:border-[var(--accent)]"
                  placeholder="Email"
                />
              </div>

              <div className="relative mb-4">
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
                className="m-2 rounded-xl bg-[var(--accent)] p-4 font-bold text-[#0b0d0b] transition-opacity hover:opacity-90"
              >
                Send Message
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Modal;
