export type RoomType = "Standard Room" | "Deluxe Room" | "Family Suite";

export type GuestCount = "1" | "2" | "3" | "4" | "5+";

export interface BookingRequest {
  guestName: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  roomType: RoomType;
  guests: GuestCount;
}

export interface BookingValidationResult {
  valid: boolean;
  error?: string;
}

export interface BookingSubmissionResult {
  ok: boolean;
  mode: "whatsapp" | "api";
  redirectUrl?: string;
  message: string;
}

export const HOTEL_WHATSAPP_NUMBER = "918779222831";

/**
 * Returns today's local date in YYYY-MM-DD format for date input boundaries.
 */
export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Returns the next calendar day after a given YYYY-MM-DD string.
 */
export function getNextDayIsoDate(isoDate: string): string {
  if (!isoDate) return getTodayIsoDate();
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return getTodayIsoDate();
  const date = new Date(parts[0], parts[1] - 1, parts[2] + 1);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Validates reservation request fields, ensuring check-out is strictly after check-in.
 */
export function validateBookingRequest(
  payload: BookingRequest
): BookingValidationResult {
  const trimmedName = payload.guestName.trim();
  if (!trimmedName) {
    return {
      valid: false,
      error: "Please enter the primary guest name.",
    };
  }

  if (!payload.checkIn) {
    return {
      valid: false,
      error: "Please select a check-in date.",
    };
  }

  if (!payload.checkOut) {
    return {
      valid: false,
      error: "Please select a check-out date.",
    };
  }

  if (payload.checkOut <= payload.checkIn) {
    return {
      valid: false,
      error: "Check-out date must be after the check-in date.",
    };
  }

  return { valid: true };
}

/**
 * Builds the prefilled WhatsApp URL to +91 87792 22831.
 */
export function buildWhatsAppBookingUrl(payload: BookingRequest): string {
  const nights = calculateNights(payload.checkIn, payload.checkOut);
  const nightLabel =
    nights > 0 ? ` (${nights} ${nights === 1 ? "night" : "nights"})` : "";

  const lines = [
    "Hello Five Arrowz Hotel, I would like to check room availability.",
    `Name: ${payload.guestName.trim()}`,
    `Room: ${payload.roomType}`,
    `Check-in: ${payload.checkIn}`,
    `Check-out: ${payload.checkOut}${nightLabel}`,
    `Guests: ${payload.guests}`,
  ];

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=${text}`;
}

/**
 * Calculates the number of nights between two YYYY-MM-DD dates.
 */
export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut || checkOut <= checkIn) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diffMs = end.getTime() - start.getTime();
  return Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
}

/**
 * Isolated booking submission adapter.
 * Currently dispatches via prefilled WhatsApp inquiry to the hotel desk.
 * Replace the body of this function with a `fetch('/api/bookings', ...)` call
 * when connecting a live PMS or booking engine API.
 */
export async function submitBookingInquiry(
  payload: BookingRequest
): Promise<BookingSubmissionResult> {
  const validation = validateBookingRequest(payload);
  if (!validation.valid) {
    return {
      ok: false,
      mode: "whatsapp",
      message: validation.error ?? "Please verify your booking details.",
    };
  }

  const redirectUrl = buildWhatsAppBookingUrl(payload);

  if (typeof window !== "undefined") {
    window.open(redirectUrl, "_blank", "noopener,noreferrer");
  }

  return {
    ok: true,
    mode: "whatsapp",
    redirectUrl,
    message:
      "Opening WhatsApp with your reservation details prefilled for our front desk.",
  };
}
