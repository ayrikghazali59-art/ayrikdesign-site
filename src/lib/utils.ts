import type { Locale } from '../config/site';

/** Joins class names and drops empty values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Formats a plain number with locale-aware digits and Latin thousands separators. */
export function formatNumber(value: number, lang: Locale): string {
  if (lang === 'fa') {
    return new Intl.NumberFormat('fa-IR', { useGrouping: true }).format(value).replace(/٬/g, ',');
  }
  return new Intl.NumberFormat('en-US', { useGrouping: true }).format(value);
}

/** Formats a price in Toman (number only, without the currency word). */
export function formatPrice(value: number, lang: Locale): string {
  return formatNumber(value, lang);
}

/** Formats an index as a two-digit step number (۰۱، ۰۲ … / 01, 02 …). */
export function formatIndex(value: number, lang: Locale): string {
  if (lang === 'fa') {
    return new Intl.NumberFormat('fa-IR', { minimumIntegerDigits: 2, useGrouping: false }).format(value);
  }
  return String(value).padStart(2, '0');
}

/** Builds the ready-to-send order message. Placeholders are used while fields are empty. */
export function buildOrderMessage(input: {
  lang: Locale;
  name: string;
  serviceTitle: string;
  description: string;
  placeholders: { name: string; service: string; description: string };
}): string {
  const { lang, placeholders } = input;
  const name = input.name.trim() || placeholders.name;
  const service = input.serviceTitle || placeholders.service;
  const description = input.description.trim() || placeholders.description;

  if (lang === 'fa') {
    return [
      'سلام! من ' + name + ' هستم.',
      'برای دریافت خدمت «' + service + '» در AYRIKDESIGN پیام می‌دهم.',
      '',
      'توضیحات پروژه:',
      description,
      '',
      'لطفاً برای بررسی و هماهنگی سفارش راهنمایی کنید.',
    ].join('\n');
  }

  return [
    'Hello! This is ' + name + '.',
    'I would like to order "' + service + '" from AYRIKDESIGN.',
    '',
    'Project details:',
    description,
    '',
    'Please guide me through the review and coordination step.',
  ].join('\n');
}

/** Copies text to the clipboard. Returns true only when the copy really succeeded. */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy method below.
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
