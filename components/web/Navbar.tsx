"use client";

import Link from 'next/link';
import { useState, useEffect, useRef } from "react";
import { navLinks, site } from "@/utils/site";
import Logo from "./Logo";
import { FloralCorner } from "@/components/ui/Florals";
import { swipeOnHover, swipeText } from "@/utils/swipe";


/* Header text link, the logo included, with the pink swipe on hover. */
function HeaderLink({
  href,
  onClick,
  className = "",
  children,
}: {
  href: string;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`inline-block whitespace-nowrap py-1 ${swipeText} ${swipeOnHover} ${className}`}
    >
      {children}
    </Link>
  );
}

/* Navbar Component:
   Resizes based on screen size, driving 2 states (desktop + mobile menu).
   Also: hides on scroll-down / shows on scroll-up, closes the mobile menu
   when a link is clicked or when the user clicks outside the navbar. */
export function Navbar() {

  // Mobile menu open/close state
  const [isOpen, setIsOpen] = useState(false);

  // Whether the navbar is currently visible (controls the scroll hide/show)
  const [showNav, setShowNav] = useState(true);

  // Ref to the <nav> element so we can detect clicks OUTSIDE of it
  const navRef = useRef<HTMLElement>(null);

  // Force menu closed if the window grows to desktop size while open
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  /* Scroll direction tracking: compare current scrollY to the last one.
     Scrolling down -> hide nav; scrolling up -> show nav. We keep the
     previous position in a ref-like local via the effect closure. */
  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;

      // Always show near the very top of the page
      if (currentY < 10) {
        setShowNav(true);
      } else if (currentY > lastY) {
        // scrolling DOWN -> hide
        setShowNav(false);
      } else {
        // scrolling UP -> show
        setShowNav(true);
      }
      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* Outside-click: if the mobile menu is open and the user clicks anywhere
     that is NOT inside the <nav>, close it. We only attach the listener
     while the menu is open to avoid running it needlessly. */
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      ref={navRef}
      className={`sticky top-0 z-50 bg-background text-foreground font-header text-base font-bold uppercase tracking-[0.15em] md:max-lg:text-sm transition-transform duration-300 ${
        showNav ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <FloralCorner />
      <div className="w-full max-w-[1400px] mx-auto flex md:grid md:grid-cols-[1fr_auto_1fr] justify-between items-center pt-3 pb-3 px-4 md:px-6 lg:px-12">
        <HeaderLink href="/" onClick={closeMenu} className="flex-shrink-0 justify-self-start text-xl font-semibold">
          <Logo />
        </HeaderLink>

        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          {navLinks.map((link) => (
            <HeaderLink key={link.href} href={link.href}>
              {link.label}
            </HeaderLink>
          ))}
        </div>

        {/* Wrapper handles visibility so it can't clash with the link's own display */}
        <div className="hidden md:block justify-self-end">
          <HeaderLink href={site.bookingUrl}>Book Now</HeaderLink>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="md:hidden p-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden absolute top-full left-0 w-full bg-background p-6 flex flex-col gap-6 border-b border-foreground/20"
        >
          {navLinks.map((link) => (
            <HeaderLink key={link.href} href={link.href} onClick={closeMenu} className="self-start">
              {link.label}
            </HeaderLink>
          ))}
          <HeaderLink href={site.bookingUrl} onClick={closeMenu} className="self-start">
            Book Now
          </HeaderLink>
        </div>
      )}
    </nav>
  );
}
