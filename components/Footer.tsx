"use client";

import { useState, type FormEvent } from "react";
import { Facebook, Linkedin, Twitter } from "lucide-react";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FOOTER_COLUMNS, SOCIALS } from "@/lib/data";

const SOCIAL_ICONS = { facebook: Facebook, linkedin: Linkedin, twitter: Twitter };

export function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("Stay updated with FXORA news and features.");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setMessage("✓ Subscribed — thanks for joining!");
      setEmail("");
    } else {
      setMessage("Please enter a valid email address.");
    }
  };

  return (
    <footer className="footer-dark mt-[clamp(56px,8vw,100px)] bg-primary pb-6 pt-14 text-white">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 xs:gap-[30px] lg:grid-cols-[repeat(4,1fr)_1.6fr]">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h5 className="mb-4 text-[13px] font-semibold">{col.title}</h5>
              <ul>
                {col.items.map((item) => (
                  <li key={item} className="mb-2.5 text-[12.5px] opacity-80 transition duration-200 hover:translate-x-1 hover:opacity-100">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <h5 className="mb-4 text-[13px] font-semibold">Follow our newsletter</h5>
            <form onSubmit={submit} noValidate className="flex min-w-0 rounded-xl bg-white p-[5px]">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address"
                className="h-auto min-w-0 flex-1 border-0 bg-transparent px-3 text-xs text-ink shadow-none focus-visible:ring-0"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-mint2 px-3 py-[11px] text-xs font-semibold text-primary transition-colors hover:bg-mint xs:px-5"
              >
                Submit
              </button>
            </form>
            <p aria-live="polite" className="mt-2 min-h-4 text-[11px] opacity-85">
              {message}
            </p>
          </div>
        </div>

        <div className="mt-11 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-[22px] text-xs max-sm:flex-col max-sm:items-start">
          <Logo inverted className="text-[17px]" />
          <span className="opacity-55">© FXORA. All Rights Reserved.</span>
          <nav aria-label="Legal" className="flex gap-5 opacity-80">
            {["Terms", "Privacy", "Security"].map((l) => (
              <a key={l} href="#" className="hover:underline">
                {l}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {SOCIALS.map((s) => {
              const Icon = SOCIAL_ICONS[s.icon];
              return (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="grid size-[26px] place-items-center rounded-md bg-white/15 transition duration-200 hover:-translate-y-[3px] hover:bg-white hover:text-primary"
                >
                  <Icon className="size-[13px]" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
