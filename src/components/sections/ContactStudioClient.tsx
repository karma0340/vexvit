"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Clock, Mail, MapPin, Phone, Send, ShieldCheck } from "lucide-react";
import { PRODUCT_SUITES } from "@/data/products";
import { ENGINEERING_SERVICES } from "@/data/services";
import { BRAND_CONTACT } from "@/data/navigation";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SignalRippleBg } from "@/components/backgrounds/SignalRippleBg";
import { ContactDeskIllustration } from "@/components/illustrations/StudioIllustrations";

export function ContactStudioClient() {
  const searchParams = useSearchParams();
  const initialSuite = searchParams.get("suite") || "all-in-one";
  const initialService = searchParams.get("service") || "";

  const [track, setTrack] = useState<"suite" | "custom">(
    initialService ? "custom" : "suite"
  );
  const [selectedSuite, setSelectedSuite] = useState(initialSuite);
  const [selectedService, setSelectedService] = useState(
    initialService || "web"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedLabel = useMemo(() => {
    if (track === "suite") {
      return (
        PRODUCT_SUITES.find((s) => s.slug === selectedSuite)?.name ??
        "White-Label Suite"
      );
    }
    return (
      ENGINEERING_SERVICES.find((s) => s.id === selectedService)?.title ??
      "Custom Engineering"
    );
  }, [selectedService, selectedSuite, track]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="bg-[#f5efe6] text-[#131418] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 clean-skeuo-card rounded-3xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center space-y-3.5">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Check className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-semibold text-[#131418] display-tracking">
                Demo Request Prepared
              </h2>
              <p className="mx-auto max-w-md text-sm text-[#5c5852]">
                Thanks, <span className="font-medium text-[#131418]">{name}</span>.
                Your scope for{" "}
                <span className="font-medium text-blue-600">{selectedLabel}</span>{" "}
                is ready. We will reach out to{" "}
                <span className="font-mono text-[#131418]">{email}</span> within
                24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="clean-btn-light rounded-full px-4 py-2 text-xs font-medium text-[#131418] cursor-pointer"
              >
                Configure another build
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <p className="text-xs font-medium text-blue-600">
                  1. Select Track
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setTrack("suite")}
                    className={`rounded-2xl px-4 py-2.5 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      track === "suite"
                        ? "bg-[#131418] text-white"
                        : "clean-btn-light text-[#5c5852]"
                    }`}
                  >
                    White-Label Suite
                  </button>
                  <button
                    type="button"
                    onClick={() => setTrack("custom")}
                    className={`rounded-2xl px-4 py-2.5 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      track === "custom"
                        ? "bg-[#131418] text-white"
                        : "clean-btn-light text-[#5c5852]"
                    }`}
                  >
                    Custom Engineering
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#5c5852] mb-2">
                  2. {track === "suite" ? "Platform Vertical" : "Engineering Track"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {track === "suite"
                    ? PRODUCT_SUITES.map((s) => (
                        <button
                          key={s.slug}
                          type="button"
                          onClick={() => setSelectedSuite(s.slug)}
                          className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer ${
                            selectedSuite === s.slug
                              ? "bg-blue-600 text-white"
                              : "clean-btn-light text-[#5c5852]"
                          }`}
                        >
                          {s.shortName}
                        </button>
                      ))
                    : ENGINEERING_SERVICES.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => setSelectedService(svc.id)}
                          className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer ${
                            selectedService === svc.id
                              ? "bg-blue-600 text-white"
                              : "clean-btn-light text-[#5c5852]"
                          }`}
                        >
                          {svc.title.split("&")[0].trim()}
                        </button>
                      ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-[#3a3733] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full clean-skeuo-well rounded-xl px-3.5 py-2.5 text-sm text-[#131418] placeholder:text-[#8c8478] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#3a3733] mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full clean-skeuo-well rounded-xl px-3.5 py-2.5 text-sm text-[#131418] placeholder:text-[#8c8478] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#3a3733] mb-1">
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full clean-skeuo-well rounded-xl px-3.5 py-2.5 text-sm text-[#131418] placeholder:text-[#8c8478] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#3a3733] mb-1">
                  Target City, Features or Timeline
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your launch market, target platforms, or custom integrations..."
                  className="w-full clean-skeuo-well rounded-xl px-3.5 py-2.5 text-sm text-[#131418] placeholder:text-[#8c8478] focus:outline-none"
                />
              </div>

              <MagneticButton type="submit" variant="primary" size="lg">
                <Send className="h-4 w-4" />
                <span>Book Demo for {selectedLabel}</span>
              </MagneticButton>
            </form>
          )}
        </div>

        {/* Right Signal Ripple Panel with Crisp SVG Contact Desk Illustration */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative overflow-hidden rounded-3xl bg-[#0e1118] text-white p-6 spatial-frame space-y-5">
            <SignalRippleBg className="opacity-55" />

            <div className="relative z-10 flex items-center gap-4">
              <div className="rounded-2xl bg-white/[0.06] p-2 shrink-0">
                <ContactDeskIllustration className="h-16 w-16" />
              </div>
              <div>
                <p className="text-xs text-blue-400">Direct Channels</p>
                <h2 className="mt-0.5 text-xl font-semibold display-tracking">
                  Talk straight to architects.
                </h2>
              </div>
            </div>

            <div className="relative z-10 space-y-3 text-xs sm:text-sm">
              <div className="rounded-2xl spatial-card p-3.5 flex items-start gap-3">
                <Mail className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-400 text-[11px]">Email</p>
                  <p className="font-mono text-white">{BRAND_CONTACT.email}</p>
                </div>
              </div>
              <div className="rounded-2xl spatial-card p-3.5 flex items-start gap-3">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-400 text-[11px]">Phone / WhatsApp</p>
                  <p className="font-mono text-white">{BRAND_CONTACT.phone}</p>
                  <p className="font-mono text-slate-300">
                    {BRAND_CONTACT.altPhone}
                  </p>
                </div>
              </div>
              <div className="rounded-2xl spatial-card p-3.5 flex items-start gap-3">
                <MapPin className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-400 text-[11px]">Studio Hub</p>
                  <p className="text-slate-200">{BRAND_CONTACT.location}</p>
                </div>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-2.5 pt-2">
              <div className="rounded-xl bg-white/[0.04] p-3 flex items-center gap-2 text-xs text-slate-300">
                <Clock className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>24h SLA Reply</span>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                <span>NDA Included</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
