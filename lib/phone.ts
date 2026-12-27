/** Basic Indian mobile number check: 10 digits, optional +91 or 0 in front. */
export function isValidPhone(phone: string): boolean {
  return /^(91|0)?[6-9]\d{9}$/.test(phone.replace(/\D/g, ""));
}
