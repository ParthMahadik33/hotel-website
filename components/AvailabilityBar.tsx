"use client";

import { useState, useEffect, FormEvent } from "react";
import {
  BookingRequest,
  GuestCount,
  RoomType,
  getNextDayIsoDate,
  getTodayIsoDate,
  submitBookingInquiry,
} from "@/lib/booking";

interface AvailabilityBarProps {
  selectedRoom: RoomType;
  onSelectRoom: (room: RoomType) => void;
}

const ROOM_OPTIONS: RoomType[] = [
  "Standard Room",
  "Deluxe Room",
  "Family Suite",
];

const GUEST_OPTIONS: GuestCount[] = ["1", "2", "3", "4", "5+"];

export function AvailabilityBar({
  selectedRoom,
  onSelectRoom,
}: AvailabilityBarProps) {
  const [today, setToday] = useState<string>("2026-11-26");
  const [guestName, setGuestName] = useState<string>("");
  const [checkIn, setCheckIn] = useState<string>("2026-11-26");
  const [checkOut, setCheckOut] = useState<string>("2026-11-27");
  const [guests, setGuests] = useState<GuestCount>("2");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    const current = getTodayIsoDate();
    const tomorrow = getNextDayIsoDate(current);
    setToday(current);
    setCheckIn(current);
    setCheckOut(tomorrow);
  }, []);

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    setStatusMessage("");
    setIsError(false);
    if (checkOut && value && checkOut <= value) {
      setCheckOut(getNextDayIsoDate(value));
    }
  };

  const handleCheckOutChange = (value: string) => {
    setCheckOut(value);
    setStatusMessage("");
    setIsError(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage("");
    setIsError(false);

    const payload: BookingRequest = {
      guestName,
      checkIn,
      checkOut,
      roomType: selectedRoom,
      guests,
    };

    const result = await submitBookingInquiry(payload);
    if (!result.ok) {
      setIsError(true);
      setStatusMessage(result.message);
      return;
    }

    setIsError(false);
    setStatusMessage(result.message);
  };

  return (
    <section
      id="availability"
      aria-label="Check Room Availability"
      className="relative z-20 max-w-[1360px] mx-auto px-4 sm:px-8 -mt-14 md:-mt-20"
    >
      <div className="bg-charcoal border border-hairline p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-hairline">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold font-medium">
              Direct Desk Reservation
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ivory mt-0.5">
              Check Room Availability
            </h2>
          </div>
          <p className="text-xs text-silver">
            Instant inquiry via WhatsApp to our 24-hour Sakinaka reception desk
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end"
        >
          {/* Guest Name */}
          <div className="lg:col-span-1">
            <label
              htmlFor="booking-name"
              className="block text-xs uppercase tracking-[0.14em] text-silver mb-2"
            >
              Your Name
            </label>
            <input
              id="booking-name"
              name="guestName"
              type="text"
              required
              autoComplete="name"
              placeholder="Full name"
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                if (isError) setStatusMessage("");
              }}
              className="w-full h-12 bg-obsidian text-ivory placeholder:text-silver/50 border border-hairline focus:border-gold-light px-3.5 text-sm transition-colors"
            />
          </div>

          {/* Check-in Date */}
          <div className="lg:col-span-1">
            <label
              htmlFor="booking-checkin"
              className="block text-xs uppercase tracking-[0.14em] text-silver mb-2"
            >
              Check-in
            </label>
            <input
              id="booking-checkin"
              name="checkIn"
              type="date"
              required
              min={today}
              value={checkIn}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="w-full h-12 bg-obsidian text-ivory border border-hairline focus:border-gold-light px-3.5 text-sm transition-colors"
            />
          </div>

          {/* Check-out Date */}
          <div className="lg:col-span-1">
            <label
              htmlFor="booking-checkout"
              className="block text-xs uppercase tracking-[0.14em] text-silver mb-2"
            >
              Check-out
            </label>
            <input
              id="booking-checkout"
              name="checkOut"
              type="date"
              required
              min={checkIn ? getNextDayIsoDate(checkIn) : today}
              value={checkOut}
              onChange={(e) => handleCheckOutChange(e.target.value)}
              className="w-full h-12 bg-obsidian text-ivory border border-hairline focus:border-gold-light px-3.5 text-sm transition-colors"
            />
          </div>

          {/* Room Type */}
          <div className="lg:col-span-1">
            <label
              htmlFor="booking-room"
              className="block text-xs uppercase tracking-[0.14em] text-silver mb-2"
            >
              Room Category
            </label>
            <select
              id="booking-room"
              name="roomType"
              value={selectedRoom}
              onChange={(e) => onSelectRoom(e.target.value as RoomType)}
              className="w-full h-12 bg-obsidian text-ivory border border-hairline focus:border-gold-light px-3.5 text-sm transition-colors"
            >
              {ROOM_OPTIONS.map((room) => (
                <option key={room} value={room} className="bg-obsidian text-ivory">
                  {room}
                </option>
              ))}
            </select>
          </div>

          {/* Guests */}
          <div className="lg:col-span-1">
            <label
              htmlFor="booking-guests"
              className="block text-xs uppercase tracking-[0.14em] text-silver mb-2"
            >
              Guests
            </label>
            <select
              id="booking-guests"
              name="guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value as GuestCount)}
              className="w-full h-12 bg-obsidian text-ivory border border-hairline focus:border-gold-light px-3.5 text-sm transition-colors"
            >
              {GUEST_OPTIONS.map((count) => (
                <option
                  key={count}
                  value={count}
                  className="bg-obsidian text-ivory"
                >
                  {count} {count === "1" ? "Guest" : "Guests"}
                </option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <div className="lg:col-span-1">
            <button
              type="submit"
              className="w-full h-12 bg-gold hover:bg-gold-light active:translate-y-[1px] text-obsidian font-semibold text-sm px-5 transition-all duration-300 ease-editorial"
            >
              Book on WhatsApp
            </button>
          </div>
        </form>

        {/* Status / Validation Feedback */}
        <div
          role="status"
          aria-live="polite"
          className="mt-3 min-h-[1.25rem] text-xs"
        >
          {statusMessage && (
            <p className={isError ? "text-gold-light font-medium" : "text-silver"}>
              {statusMessage}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
