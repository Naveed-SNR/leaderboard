import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ShoppingCart01Icon, Menu01Icon } from "@hugeicons/core-free-icons";

export function Navbar() {
  return (
    <nav className="w-full border-b border-border/10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-20 items-center justify-between px-6 lg:px-12">
        {/* Left - Logo */}
        <div className="flex w-full md:w-1/4 items-center justify-between md:justify-start">
          <Link
            href="/"
            className="flex items-center gap-1 font-extrabold text-3xl tracking-tighter uppercase"
          >
            <span className="text-primary">EMPIRE</span>
            <span className="text-foreground">DROP</span>
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-foreground hover:text-primary transition-colors">
            <HugeiconsIcon icon={Menu01Icon} size={28} />
          </button>
        </div>

        {/* Center - Links */}
        <div className="hidden md:flex w-2/4 justify-center items-center gap-8 lg:gap-12 text-sm font-semibold tracking-wide">
          <Link href="/games" className="hover:text-primary transition-colors">
            GAMES
          </Link>
          <Link href="/challenges" className="hover:text-primary transition-colors">
            CHALLENGES
          </Link>
          <Link href="/rewards" className="hover:text-primary transition-colors">
            REWARDS
          </Link>
        </div>

        {/* Right - Actions */}
        <div className="hidden md:flex w-1/4 items-center justify-end gap-6">
          <Link href="/shop" className="text-foreground/80 hover:text-primary transition-colors flex items-center justify-center">
            <HugeiconsIcon icon={ShoppingCart01Icon} size={24} />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="inline-flex h-10 items-center justify-center border border-input px-8 text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-accent hover:text-accent-foreground rounded-md"
            >
              LOG IN
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-10 items-center justify-center bg-primary px-8 text-sm font-semibold text-primary-foreground uppercase tracking-wider transition-colors hover:bg-primary/90 rounded-md"
            >
              SIGN UP
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
