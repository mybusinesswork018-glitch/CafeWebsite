import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
  ExternalLink,
  Check,
} from 'lucide-react';
import { CAFE_INFO, buildWhatsAppUrl } from '../data/cafeData';
import { BrandMark } from './BrandMark';

export const LocationContactFooter: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Table Reservation / Dine-in');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setFormError('Please enter your name so we can address your inquiry.');
      return;
    }
    if (guestPhone.trim() && !/^[+\d\s()-]{8,18}$/.test(guestPhone.trim())) {
      setFormError('Please enter a valid contact number.');
      return;
    }

    setFormError(null);
    const composed = [
      `Hello Black Bird's Cafe,`,
      `Name: ${guestName.trim()}`,
      guestPhone.trim() ? `Phone: ${guestPhone.trim()}` : null,
      `Inquiry: ${inquiryType}`,
      notes.trim() ? `Details: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(composed);
    setSubmittedUrl(url);
  };

  return (
    <>
      <section id="contact" className="relative z-10 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-divider mb-16" />

          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C8A45D] font-medium">
              08. Visit &amp; Connect
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
              Find Black Bird&apos;s Cafe in Naroda
            </h2>
            <p className="text-sm sm:text-base text-[#B6ADA0]">
              Drop in for Dine-in, pick up a Takeaway order, or reserve tables for birthdays and
              anniversaries.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Contact Info + Map Card */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="rounded-sm card-surface p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C8A45D]">
                      <MapPin className="w-4 h-4 text-[#D95D24]" />
                      <span>Address</span>
                    </div>
                    <p className="text-sm text-[#F5EFE6] leading-relaxed">{CAFE_INFO.address}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C8A45D]">
                        <Phone className="w-4 h-4 text-[#D95D24]" />
                        <span>Direct Phone</span>
                      </div>
                      <a
                        href={CAFE_INFO.phoneHref}
                        className="block text-base font-semibold text-[#F5EFE6] hover:text-[#D95D24] transition-colors tabular-nums"
                      >
                        {CAFE_INFO.phoneDisplay}
                      </a>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C8A45D]">
                        <Clock className="w-4 h-4 text-[#D95D24]" />
                        <span>Opening Hours</span>
                      </div>
                      <p className="text-sm text-[#F5EFE6] tabular-nums">
                        {CAFE_INFO.openingHours}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="gold-divider" />

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CAFE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5EFE6] bg-[#D95D24] hover:bg-[#EA7339] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4" />
                    Get Directions
                  </a>

                  <a
                    href={CAFE_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5EFE6] border border-[#C8A45D]/35 hover:border-[#D95D24] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#C8A45D]" />
                    Call Now
                  </a>

                  <a
                    href={buildWhatsAppUrl(
                      "Hello Black Bird's Cafe, I would like to connect regarding dining / celebrations."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5EFE6] border border-[#C8A45D]/35 hover:border-[#D95D24] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C8A45D]" />
                    WhatsApp Chat
                  </a>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="rounded-sm card-surface overflow-hidden flex-1 min-h-[260px] relative">
                <iframe
                  title="Black Bird's Cafe Location Map in Naroda, Ahmedabad"
                  src={CAFE_INFO.mapsEmbedQuery}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[260px] border-0 grayscale contrast-125 opacity-90"
                />
              </div>
            </div>

            {/* Direct WhatsApp Inquiry Composer */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleInquirySubmit}
                noValidate
                className="h-full rounded-sm card-surface p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#C8A45D]">
                      Quick Inquiry
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6] mt-1">
                      Reserve a Table or Plan a Celebration
                    </h3>
                    <p className="text-xs text-[#B6ADA0] mt-1.5">
                      Prepare your message and send directly to our WhatsApp desk (
                      <span className="tabular-nums">{CAFE_INFO.phoneDisplay}</span>).
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-medium text-[#F5EFE6] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#0D0D10] border border-[#C8A45D]/20 focus:border-[#D95D24] rounded-sm text-[#F5EFE6] placeholder:text-[#B6ADA0]/55 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-medium text-[#F5EFE6] mb-1.5"
                      >
                        Phone Number (Optional)
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#0D0D10] border border-[#C8A45D]/20 focus:border-[#D95D24] rounded-sm text-[#F5EFE6] placeholder:text-[#B6ADA0]/55 focus:outline-none tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-type"
                        className="block text-xs font-medium text-[#F5EFE6] mb-1.5"
                      >
                        Purpose of Visit
                      </label>
                      <select
                        id="inquiry-type"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#0D0D10] border border-[#C8A45D]/20 focus:border-[#D95D24] rounded-sm text-[#F5EFE6] focus:outline-none"
                      >
                        <option value="Table Reservation / Dine-in">
                          Table Reservation / Dine-in
                        </option>
                        <option value="Birthday Party">Birthday Party</option>
                        <option value="Anniversary Celebration">Anniversary Celebration</option>
                        <option value="All Types of Celebrations">
                          Group Gathering / Celebration
                        </option>
                        <option value="Takeaway Order Inquiry">Takeaway Order Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-notes"
                        className="block text-xs font-medium text-[#F5EFE6] mb-1.5"
                      >
                        Date, Time &amp; Guest Count
                      </label>
                      <textarea
                        id="inquiry-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g., Saturday 7:30 PM, 6 guests"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#0D0D10] border border-[#C8A45D]/20 focus:border-[#D95D24] rounded-sm text-[#F5EFE6] placeholder:text-[#B6ADA0]/55 focus:outline-none resize-none"
                      />
                    </div>
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs text-[#EA7339]">
                      {formError}
                    </p>
                  )}

                  {submittedUrl && (
                    <div className="rounded-sm bg-[#161A14] border border-[#C8A45D]/35 p-4 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#F5EFE6]">
                        <Check className="w-4 h-4 text-[#C8A45D]" />
                        <span>Inquiry ready for Black Bird&apos;s Cafe WhatsApp</span>
                      </div>
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#D95D24] hover:text-[#EA7339] underline underline-offset-4"
                      >
                        Open WhatsApp Chat Now
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#F5EFE6] bg-[#D95D24] hover:bg-[#EA7339] rounded-sm transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Prepare WhatsApp Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#C8A45D]/15 bg-[#080809]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <BrandMark size="md" showWordmark />
              <p className="text-sm text-[#B6ADA0] leading-relaxed max-w-sm">
                {CAFE_INFO.businessType} in Naroda, Ahmedabad. Serving freshly crafted dishes, thick
                shakes, coffees, mocktails, and memorable private celebrations.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-medium">
                Navigation
              </p>
              <ul className="space-y-2 text-sm text-[#B6ADA0]">
                <li>
                  <a href="#home" className="hover:text-[#F5EFE6] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#F5EFE6] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-[#F5EFE6] transition-colors">
                    Menu
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#F5EFE6] transition-colors">
                    Food Gallery
                  </a>
                </li>
                <li>
                  <a href="#celebrations" className="hover:text-[#F5EFE6] transition-colors">
                    Celebrations
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#F5EFE6] transition-colors">
                    Reviews
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#F5EFE6] transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm text-[#B6ADA0]">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-medium">
                Location &amp; Hours
              </p>
              <p className="leading-relaxed">{CAFE_INFO.address}</p>
              <p className="tabular-nums text-[#F5EFE6]">{CAFE_INFO.openingHours}</p>
              <p className="tabular-nums">
                <a href={CAFE_INFO.phoneHref} className="hover:text-[#D95D24] transition-colors">
                  {CAFE_INFO.phoneDisplay}
                </a>
              </p>
              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8A45D] hover:text-[#EA7339] pt-1"
              >
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="gold-divider my-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B6ADA0]">
            <p>© {new Date().getFullYear()} Black Bird&apos;s Cafe. All rights reserved.</p>
            <p>Dine-in &amp; Takeaway · Naroda, Ahmedabad</p>
          </div>
        </div>
      </footer>

      {/* Fixed Bottom-Left WhatsApp Button (9316676958) */}
      <a
        href="https://wa.me/919316676958"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Black Bird's Cafe on WhatsApp +91 93166 76958"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#131316]/95 backdrop-blur-md text-[#F5EFE6] border border-[#25D366]/60 hover:border-[#25D366] shadow-[0_10px_28px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
      >
        <span className="w-7 h-7 rounded-full bg-[#25D366] text-[#0B0B0C] flex items-center justify-center shrink-0">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.78 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.42 1.3-1.95 1.38-.51.08-1.14.11-1.84-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.78-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.73.81 2.03.96.3.15.49.22.56.34.08.13.08.73-.16 1.41z" />
          </svg>
        </span>
        <span className="text-xs font-semibold tracking-wide whitespace-nowrap">
          WhatsApp
        </span>
      </a>
    </>
  );
};
