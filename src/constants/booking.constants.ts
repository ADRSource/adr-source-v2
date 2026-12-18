/** Where the adr-booking app is served. Set NEXT_PUBLIC_BOOKING_ORIGIN=http://localhost:3000 to test against a local copy. */
export const BOOKING_ORIGIN = process.env.NEXT_PUBLIC_BOOKING_ORIGIN ?? 'https://book.adrsource.com';

export const BOOKING_EMBED_SRC = `${BOOKING_ORIGIN}/embed.js`;
