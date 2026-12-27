const DIGITS = '০১২৩৪৫৬৭৮৯';

/** Convert western digits in any value to Bengali digits. */
export const bn = (value) => String(value).replace(/\d/g, (d) => DIGITS[d]);

/** Two-digit Bengali number, e.g. 7 -> ০৭. */
export const bn2 = (n) => bn(String(n).padStart(2, '0'));
