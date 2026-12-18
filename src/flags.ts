import { vercelAdapter } from '@flags-sdk/vercel';
import { flag } from 'flags/next';

/**
 * Swaps the nadn.org calendar iframes for the adr-booking embed on /schedule and neutral pages.
 * Falls back to the nadn.org calendars if the flag can't be evaluated.
 */
export const newBookingCalendar = flag<boolean>({
  key: 'new-booking-calendar',
  adapter: vercelAdapter(),
  defaultValue: false,
});
