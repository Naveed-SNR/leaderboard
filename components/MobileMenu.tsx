"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon, Cancel01Icon, ShoppingCart01Icon } from "@hugeicons/core-free-icons";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const overlay = (
    <div
      className={`fixed inset-0 z-40 bg-background flex flex-col items-center justify-center transition-all duration-500 ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
      onClick={() => setIsOpen(false)}
    >
      <nav
        className="flex flex-col items-center space-y-8"
        onClick={(e) => e.stopPropagation()}
      >
        <Link
          href="/games"
          className={`text-2xl font-semibold tracking-wide hover:text-primary transition-all duration-500 ${
            isOpen ? "opacity-100 translate-y-0 delay-100" : "opacity-0 translate-y-4 delay-0"
          }`}
          onClick={() => setIsOpen(false)}
        >
          GAMES
        </Link>
        <Link
          href="/challenges"
          className={`text-2xl font-semibold tracking-wide hover:text-primary transition-all duration-500 ${
            isOpen ? "opacity-100 translate-y-0 delay-150" : "opacity-0 translate-y-4 delay-0"
          }`}
          onClick={() => setIsOpen(false)}
        >
          CHALLENGES
        </Link>
        <Link
          href="/rewards"
          className={`text-2xl font-semibold tracking-wide hover:text-primary transition-all duration-500 ${
            isOpen ? "opacity-100 translate-y-0 delay-200" : "opacity-0 translate-y-4 delay-0"
          }`}
          onClick={() => setIsOpen(false)}
        >
          REWARDS
        </Link>
        <hr className="border-border/20 w-32" />
        <Link
          href="/shop"
          className={`text-2xl font-semibold tracking-wide hover:text-primary transition-all duration-500 flex items-center gap-2 ${
            isOpen ? "opacity-100 translate-y-0 delay-250" : "opacity-0 translate-y-4 delay-0"
          }`}
          onClick={() => setIsOpen(false)}
        >
          <HugeiconsIcon icon={ShoppingCart01Icon} size={24} />
          SHOP
        </Link>
        <div
          className={`flex items-center gap-4 pt-4 transition-all duration-500 ${
            isOpen ? "opacity-100 translate-y-0 delay-300" : "opacity-0 translate-y-4 delay-0"
          }`}
        >
          <Link
            href="/login"
            className="inline-flex h-12 items-center justify-center border border-input px-10 text-lg font-semibold uppercase tracking-wider rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
            onClick={() => setIsOpen(false)}
          >
            LOG IN
          </Link>
          <Link
            href="/signup"
            className="inline-flex h-12 items-center justify-center bg-primary px-10 text-lg font-semibold text-primary-foreground uppercase tracking-wider rounded-md hover:bg-primary/90 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            SIGN UP
          </Link>
        </div>
      </nav>
    </div>
  );

  return (
    <>
      <button
        className="xl:hidden text-foreground hover:text-primary transition-colors relative z-50"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        <div className="relative w-7 h-7">
          <span
            className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
              isOpen ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
            }`}
          >
            <HugeiconsIcon icon={Menu01Icon} size={28} />
          </span>
          <span
            className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
              isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"
            }`}
          >
            <HugeiconsIcon icon={Cancel01Icon} size={28} />
          </span>
        </div>
      </button>
      {mounted && createPortal(overlay, document.body)}
    </>
  );
}
