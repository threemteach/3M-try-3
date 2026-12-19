export const socialIconButtonClass =
  "flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#312354] transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function InstagramIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M13.7 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5H17V3.7c-.7-.1-1.5-.2-2.3-.2-2.3 0-3.9 1.4-3.9 4.1v2.3H8.2V13h2.6v8h2.9Z" />
    </svg>
  );
}

export function TikTokIcon({ className = "h-[21px] w-[21px]" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M14.1 3h3.1c.3 1.8 1.4 3.4 3 4.3v3.1a8.3 8.3 0 0 1-3-1v5.9A5.7 5.7 0 1 1 12.3 9v3.1a2.7 2.7 0 1 0 1.8 2.6V3Z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="currentColor">
      <path d="M27.3 4.6A15.8 15.8 0 0 0 2.5 23.7L.3 31.8l8.3-2.2a15.7 15.7 0 0 0 7.5 1.9h.1A15.8 15.8 0 0 0 27.3 4.6ZM16.2 28.8a13 13 0 0 1-6.6-1.8l-.5-.3-4.9 1.3 1.3-4.8-.3-.5a13 13 0 1 1 11 6.1Zm7.1-9.7c-.4-.2-2.3-1.1-2.7-1.3-.3-.1-.6-.2-.8.2-.2.4-1 1.3-1.2 1.5-.2.3-.4.3-.8.1a10.7 10.7 0 0 1-3.2-2 12 12 0 0 1-2.2-2.8c-.2-.4 0-.6.2-.8l.6-.7.4-.7c.1-.3 0-.5 0-.7l-1.2-2.8c-.3-.8-.7-.7-1-.7h-.8c-.3 0-.7.1-1.1.5-.4.4-1.5 1.5-1.5 3.6s1.6 4.2 1.8 4.5c.2.3 3.1 4.7 7.5 6.6 1 .5 1.9.7 2.5.9 1 .3 2 .3 2.7.2.8-.1 2.3-1 2.7-1.9.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.8-.5Z" />
    </svg>
  );
}
