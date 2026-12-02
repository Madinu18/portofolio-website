"use client";
import Link from "next/link";
import React, { useState } from "react";
import NavLink from "./NavLink";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import MenuOverlay from "./MenuOverlay";
import styles from "./glowButton.module.css";
import Modal from "./Modal";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  {
    title: "Home",
    path: "#home",
  },
  {
    title: "Journey",
    path: "#journey",
  },
  {
    title: "Papers",
    path: "#papers",
  },
  {
    title: "Skills",
    path: "#skills",
  },
  {
    title: "Projects",
    path: "#projects",
  },
];

const Navbar = ({ site }) => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-10 border-b border-[var(--border)]"
      style={{ backgroundColor: "var(--header-bg)", backdropFilter: "blur(8px)" }}
    >
      <div className="flex flex-wrap items-center justify-between mx-auto pt-6 pb-6 pr-6 pl-6 md:pr-12 md:pl-12">
        <Link
          href={"/"}
          className="text-2xl md:text-4xl text-[var(--text)] font-semibold"
        >
          PORTOFOLIO
        </Link>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setNavbarOpen(!navbarOpen)}
            aria-label={navbarOpen ? "Close menu" : "Open menu"}
            className="flex items-center px-3 py-2 border rounded border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]"
          >
            {!navbarOpen ? (
              <Bars3Icon className="h-5 w-5" />
            ) : (
              <XMarkIcon className="h-5 w-5" />
            )}
          </button>
        </div>

        <div
          className="menu hidden md:flex md:items-center md:space-x-6 md:w-auto"
          id="navbar"
        >
          <ul className="flex p-4 md:p-0 sd:flex-row md:space-x-8 mt-0">
            {navLinks.map((link, index) => (
              <li key={index}>
                <NavLink href={link.path} title={link.title} />
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button onClick={openModal} className={`${styles.btn}`}>
              Contact Me
            </button>
          </div>
        </div>
      </div>

      {navbarOpen ? (
        <>
          <motion.div
            className="flex flex-col my-5 items-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <MenuOverlay links={navLinks} />
            <button
              onClick={openModal}
              className={`${styles.btnMobile} p-4 m-2 rounded-xl font-bold w-[80%]`}
            >
              Contact Me
            </button>
          </motion.div>
        </>
      ) : null}

      {modalOpen && <Modal closeModal={closeModal} site={site} />}
    </nav>
  );
};

export default Navbar;
