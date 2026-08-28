import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimestamp(dateStr?: string): string {
  if (!dateStr) return '2026-08-28 10:21:43 UTC';
  try {
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? dateStr : d.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
  } catch {
    return dateStr;
  }
}

export function formatTimeOnly(dateStr?: string): string {
  if (!dateStr) return '10:21:43';
  try {
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? dateStr : d.toTimeString().substring(0, 8);
  } catch {
    return dateStr;
  }
}
