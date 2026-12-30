"use client";

import React, { useState } from "react";
import { X, Check } from "lucide-react";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIME_SLOTS = ["6:00 PM", "7:30 PM", "8:45 PM", "9:45 PM"];
const SEATINGS = ["Chef's Dum Counter", "Main Dining Room", "Private Copper Alcove"];

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [guests, setGuests] = useState("2 Guests");
  const [date, setDate] = useState("2026-12-31");
  const [time, setTime] = useState("7:30 PM");
  const [seating, setSeating] = useState("Main Dining Room");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Table Reservation"
    >
      <div className="relative w-full max-w-lg border border-[#F5EFE6]/15 bg-[#0D0D0D] p-7 text-[#F5EFE6] shadow-2xl sm:p-10">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close reservation dialog"
          className="absolute top-5 right-5 cursor-pointer p-2 text-[#8A857D] transition-colors hover:text-[#F5EFE6]"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <p className="text-[10px] tracking-[0.32em] text-[#D4A359] uppercase">
              PRIVATE DINING &amp; HEARTH
            </p>
            <h3 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
              Reserve Your Handi
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#8A857D]">
              Each dum handi is sealed ninety minutes prior to seating. Please select your
              evening preference below.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-[0.22em] text-[#8A857D] uppercase">
                    Party Size
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-2 w-full border border-[#F5EFE6]/15 bg-[#050505] px-3 py-2.5 text-xs text-[#F5EFE6] focus:border-[#D4A359] focus:outline-none"
                  >
                    {["2 Guests", "4 Guests", "6 Guests", "8 Guests (Royal Table)"].map(
                      (option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.22em] text-[#8A857D] uppercase">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-2 w-full border border-[#F5EFE6]/15 bg-[#050505] px-3 py-2.5 text-xs text-[#F5EFE6] focus:border-[#D4A359] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.22em] text-[#8A857D] uppercase">
                  Seating Time
                </label>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`cursor-pointer border px-2 py-2 text-[11px] transition-colors ${
                        time === slot
                          ? "border-[#D4A359] bg-[#D4A359]/15 text-[#D4A359]"
                          : "border-[#F5EFE6]/12 bg-[#050505] text-[#8A857D] hover:text-[#F5EFE6]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.22em] text-[#8A857D] uppercase">
                  Experience
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {SEATINGS.map((area) => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => setSeating(area)}
                      className={`cursor-pointer border px-3 py-2 text-[11px] transition-colors ${
                        seating === area
                          ? "border-[#D4A359] bg-[#D4A359]/15 text-[#D4A359]"
                          : "border-[#F5EFE6]/12 bg-[#050505] text-[#8A857D] hover:text-[#F5EFE6]"
                      }`}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border border-[#F5EFE6]/15 bg-[#050505] px-3.5 py-2.5 text-xs text-[#F5EFE6] placeholder:text-[#8A857D]/60 focus:border-[#D4A359] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border border-[#F5EFE6]/15 bg-[#050505] px-3.5 py-2.5 text-xs text-[#F5EFE6] placeholder:text-[#8A857D]/60 focus:border-[#D4A359] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer border border-[#D4A359] bg-[#D4A359] py-3 text-[11px] font-semibold tracking-[0.26em] text-[#050505] uppercase transition-all hover:bg-[#e1b46e]"
              >
                CONFIRM RESERVATION
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D4A359]/40 bg-[#D4A359]/10 text-[#D4A359]">
              <Check className="h-5 w-5" />
            </div>
            <p className="mt-5 text-[10px] tracking-[0.3em] text-[#D4A359] uppercase">
              HANDI RESERVED
            </p>
            <h3 className="mt-2 font-serif text-3xl text-[#F5EFE6]">
              We look forward to hosting you{name ? `, ${name}` : ""}.
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#8A857D]">
              {guests} · {date} at {time} · {seating}
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-7 cursor-pointer border border-[#F5EFE6]/25 px-6 py-2.5 text-[10px] tracking-[0.24em] text-[#F5EFE6] uppercase transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
            >
              RETURN TO EXPERIENCE
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
