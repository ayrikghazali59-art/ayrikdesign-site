/** Simple Android robot mark used for the APK download buttons and section. */
export function AndroidIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path fill="currentColor" d="M4.4 15.4c0-3.6 3.4-6.5 7.6-6.5s7.6 2.9 7.6 6.5H4.4Z" />
      <path
        fill="currentColor"
        d="M4.4 16.8h15.2v3.4c0 .6-.5 1.1-1.1 1.1h-2v1.4a1 1 0 1 1-2 0v-1.4H9.5v1.4a1 1 0 1 1-2 0v-1.4h-2c-.6 0-1.1-.5-1.1-1.1v-3.4Z"
      />
      <circle cx="8.6" cy="12.3" r=".85" fill="#04050a" opacity=".85" />
      <circle cx="15.4" cy="12.3" r=".85" fill="#04050a" opacity=".85" />
      <path
        d="M6.8 9.3 5.5 7.2M17.2 9.3l1.3-2.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
