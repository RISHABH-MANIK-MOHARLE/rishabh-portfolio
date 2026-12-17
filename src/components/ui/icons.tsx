/**
 * Inline SVG icon set — matching the geometric, minimal style of the
 * reference template. All icons inherit `currentColor`.
 */

export function ArrowUpRight({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 15) / 16} viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Sparkle({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M20 0C20.3015 10.9184 29.0816 19.6985 40 20C29.0816 20.3015 20.3015 29.0816 20 40C19.6985 29.0816 10.9184 20.3015 0 20C10.9184 19.6985 19.6985 10.9184 20 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PlusIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 11) / 12} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M4.512 10.8V0H6.984V10.8H4.512ZM0 6.6V4.2H11.52V6.6H0Z" fill="currentColor" />
    </svg>
  );
}

export function PlusCircle({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M9 0C13.9706 0 18 4.02944 18 9C18 13.9706 13.9706 18 9 18C4.02944 18 0 13.9706 0 9C0 4.02944 4.02944 0 9 0ZM8 5V8H5V10H8V13H10V10H13V8H10V5H8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function QuoteIcon() {
  return (
    <svg width="30" height="38" viewBox="0 0 34 43" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M12.5 26.66L3.00442 26.66C0.68247 26.66 -0.759179 24.4843 0.420807 22.761L14.986 1.48852C16.7967 -1.15609 21.5 -0.0494029 21.5 3.02127L21.5 16.34L30.9956 16.34C33.3175 16.34 34.7592 18.5157 33.5792 20.239L19.014 41.5115C17.2033 44.1561 12.5 43.0494 12.5 39.9787L12.5 26.66Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ── social platform icons ─────────────────────────────────────── */

export function SocialIcon({ platform, size = 18 }: { platform: string; size?: number }) {
  switch (platform) {
    case "github":
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg width={size} height={size} viewBox="0 0 18 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M15.335 15.339H12.669V11.162C12.669 10.166 12.649 8.885 11.281 8.885C9.891 8.885 9.679 9.968 9.679 11.089V15.339H7.013V6.75H9.574V7.921H9.608C9.966 7.246 10.836 6.533 12.136 6.533C14.837 6.533 15.336 8.311 15.336 10.625L15.335 15.339ZM4.003 5.575C3.145 5.575 2.456 4.88 2.456 4.026C2.456 3.173 3.146 2.479 4.003 2.479C4.858 2.479 5.551 3.173 5.551 4.026C5.551 4.88 4.857 5.575 4.003 5.575ZM5.339 15.339H2.666V6.75H5.339V15.339ZM16.669 0H1.328C0.594 0 0 0.581 0 1.297V16.703C0 17.42 0.594 18 1.328 18H16.667C17.4 18 18 17.42 18 16.703V1.297C18 0.581 17.4 0 16.667 0H16.669Z" />
        </svg>
      );
    case "twitter":
      return (
        <svg width={size} height={(size * 15) / 16} viewBox="0 0 16 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 0H5.25L8.98421 5.21053L13.5 0H15.5L9.8895 6.47368L16 15H10.75L7.01579 9.7895L2.5 15H0.5L6.11053 8.52632L0 0ZM11.5204 13.5L2.92043 1.5H4.47957L13.0796 13.5H11.5204Z"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg width={size} height={size} viewBox="0 0 18 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M9.92475 0C10.9376 0.00167406 11.4509 0.00703828 11.8945 0.0202418L12.0692 0.025948C12.2709 0.0331213 12.47 0.0421215 12.7101 0.0533719C13.6678 0.0976265 14.3211 0.249129 14.8949 0.471887C15.4881 0.700648 15.9892 1.00966 16.4894 1.50993C16.9889 2.0102 17.298 2.51271 17.5275 3.10448C17.7494 3.67751 17.901 4.33153 17.946 5.28931C17.9567 5.52933 17.9653 5.72841 17.9725 5.93024L17.9781 6.10492C17.9913 6.5484 17.9973 7.06177 17.9992 8.07471L17.9999 8.74577C18 8.82777 18 8.91237 18 8.99967L17.9999 9.25357L17.9994 9.92472C17.9977 10.9376 17.9923 11.451 17.9791 11.8944L17.9734 12.0691C17.9662 12.271 17.9572 12.4701 17.946 12.7101C17.9017 13.6679 17.7494 14.3211 17.5275 14.8949C17.2987 15.4882 16.9889 15.9892 16.4894 16.4895C15.9892 16.989 15.4859 17.298 14.8949 17.5275C14.3211 17.7495 13.6678 17.901 12.7101 17.946C12.47 17.9567 12.2709 17.9654 12.0692 17.9725L11.8945 17.9781C11.4509 17.9914 10.9376 17.9973 9.92475 17.9993L9.25359 18C9.1716 18 9.087 18 8.99969 18H8.7458L8.07464 17.9994C7.06175 17.9977 6.54839 17.9924 6.1049 17.9791L5.93022 17.9734C5.72839 17.9662 5.5293 17.9572 5.2893 17.946C4.33151 17.9018 3.67899 17.7495 3.10448 17.5275C2.51195 17.2988 2.01018 16.989 1.50992 16.4895C1.00965 15.9892 0.701394 15.4859 0.471886 14.8949C0.249129 14.3211 0.0983735 13.6679 0.053372 12.7101C0.0426796 12.4701 0.0339582 12.271 0.026893 12.0691L0.0212318 11.8944C0.00806435 11.451 0.00206123 10.9376 0.000117163 9.92472L0 8.07471C0.00167406 7.06177 0.00702925 6.5484 0.0202327 6.10492L0.0259479 5.93024C0.0331213 5.72841 0.0421216 5.52833 0.053372 5.28931C0.0976175 4.33078 0.249129 3.67825 0.471886 3.10448C0.700638 2.51196 1.00965 2.0102 1.50992 1.50993C2.01018 1.00966 2.51271 0.701396 3.10448 0.471887C3.67825 0.249129 4.33077 0.0983735 5.2893 0.0533719C5.5293 0.0426885 5.72839 0.0339673 5.93022 0.026902L6.1049 0.0212407C6.54839 0.00806417 7.06175 0.00206102 8.07464 0.000116949L9.92475 0ZM8.99969 4.49953C6.51298 4.49953 4.49952 6.51518 4.49952 8.99967C4.49952 11.4864 6.51517 13.4998 8.99969 13.4998C11.4864 13.4998 13.4998 11.4842 13.4998 8.99967C13.4998 6.513 11.4841 4.49953 8.99969 4.49953ZM8.99969 6.2996C10.491 6.2996 11.6998 7.50805 11.6998 8.99967C11.6998 10.4909 10.4913 11.6998 8.99969 11.6998C7.50843 11.6998 6.29958 10.4914 6.29958 8.99967C6.29958 8.99941 6.29958 8.99915 6.29958 8.99889C6.29958 7.50829 7.50798 6.2996 8.99969 6.2996ZM13.7249 3.14949C13.1045 3.14949 12.5998 3.65342 12.5998 4.27376C12.5998 4.89411 13.1037 5.39882 13.7249 5.39882C14.3452 5.39882 14.8499 4.89489 14.8499 4.27376C14.8499 3.65342 14.3443 3.14871 13.7249 3.14949Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg width={size} height={(size * 13) / 18} viewBox="0 0 18 13" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16.0322 0.388283C16.8071 0.602295 17.4162 1.23059 17.6237 2.03009C17.9985 3.47775 18 6.49997 18 6.49997C18 6.49997 18 9.52214 17.6237 10.9698C17.4162 11.7694 16.8071 12.3977 16.0322 12.6116C14.6291 13 8.99997 13 8.99997 13C8.99997 13 3.37092 13 1.96772 12.6116C1.1928 12.3977 0.583804 11.7694 0.376354 10.9698C0 9.52214 0 6.49997 0 6.49997C0 6.49997 0 3.47775 0.376354 2.03009C0.583804 1.23059 1.1928 0.602295 1.96772 0.388283C3.37092 0 8.99997 0 8.99997 0C8.99997 0 14.6291 0 16.0322 0.388283ZM11.8751 6.50027L7.19879 9.2855V3.71499L11.8751 6.50027Z"
          />
        </svg>
      );
    case "dribbble":
      return (
        <svg width={size} height={size} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="9" cy="9" r="8.2" />
          <path d="M2.6 4.4C5 7.4 8 9.2 14.8 9.6M15.4 12.6C11.6 12.2 7.6 13.6 4.9 16.4M6.4 1.4C9 4.8 11 8.8 12 15.6" />
        </svg>
      );
    case "behance":
      return (
        <svg width={size} height={(size * 12) / 18} viewBox="0 0 18 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M0 0H6.3C7.9 0 9 0.8 9 2.3C9 3.3 8.5 4 7.6 4.4C8.9 4.7 9.7 5.6 9.7 7C9.7 8.9 8.3 10 6.4 10H0V0ZM3 3.6H5.6C6.3 3.6 6.8 3.3 6.8 2.7C6.8 2 6.3 1.8 5.6 1.8H3V3.6ZM3 6.3V8.2H5.9C6.7 8.2 7.2 7.9 7.2 7.2C7.2 6.5 6.7 6.2 5.9 6.2H3V6.3ZM12.7 1.2H17V2.4H12.7V1.2ZM18 6.6C18 8.8 16.5 10.2 14.4 10.2C12.3 10.2 10.8 8.7 10.8 6.6C10.8 4.5 12.3 3 14.4 3C16.5 3 18 4.5 18 6.6ZM15.1 6.6C15.1 5.7 14.8 5 14 5C13.2 5 12.9 5.7 12.9 6.6C12.9 7.5 13.2 8.2 14 8.2C14.8 8.2 15.1 7.5 15.1 6.6Z" />
        </svg>
      );
    case "medium":
      return (
        <svg width={size} height={size} viewBox="0 0 18 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M0 3.6 2.2 3.6 2.2 13.9 0 13.9V3.6ZM4 3.6H6.2L9.4 11.2 12.6 3.6H14.8L10.5 13.9H8.3L4 3.6ZM15.8 3.6H18V13.9H15.8V3.6Z" />
        </svg>
      );
    case "email":
      return (
        <svg width={size} height={(size * 12) / 18} viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.4" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="0.7" y="0.7" width="16.6" height="10.6" rx="1.6" />
          <path d="M1.4 1.6 9 7.4 16.6 1.6" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="9" cy="9" r="7.3" />
          <path d="M1.7 9h14.6M9 1.7c2 2.2 3.1 4.7 3.1 7.3s-1.1 5.1-3.1 7.3c-2-2.2-3.1-4.7-3.1-7.3S7 3.9 9 1.7Z" />
        </svg>
      );
  }
}

/* ── category / step icons (geometric style) ───────────────────── */

export function CategoryIcon({ name, size = 24 }: { name?: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
  };
  switch (name) {
    case "bolt":
      return (
        <svg {...common}>
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" fill="currentColor" />
        </svg>
      );
    case "target":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
        </svg>
      );
    case "code":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m8 6-5 6 5 6M16 6l5 6-5 6M13.5 4l-3 16" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 15c-1.5-3.5-1.2-8.7 4.5-12 .4 6.5-1 9.4-4.5 12Z" />
          <path d="M12 15c-2.5-.6-4.3.4-5.5 2.6 2.5.9 4.5.4 6.2-1.2M12 15c.5 2.4 2 3.8 4.5 4.2.3-2.6-.5-4.5-2.3-6M12 15l2.4 2.2M12 15l-2.8 1.8" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M4 20V9M10 20V4M16 20v-8M21 20H3" />
        </svg>
      );
    case "cube":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M12 2.5 21 7v10l-9 4.5L3 17V7l9-4.5Z" />
          <path d="M3 7l9 4.5L21 7M12 21.5v-10" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 13 9 5 9-5M3 17.5l9 5 9-5" />
        </svg>
      );
    case "terminal":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
          <path d="m6.5 9.5 3.5 3-3.5 3M12.5 15.5H17" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.4">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19M12 2.5c2.6 2.6 4 5.9 4 9.5s-1.4 6.9-4 9.5c-2.6-2.6-4-5.9-4-9.5s1.4-6.9 4-9.5Z" />
        </svg>
      );
    case "database":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.5">
          <ellipse cx="12" cy="5.5" rx="8" ry="3" />
          <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
        </svg>
      );
    case "palette":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2.5a9.5 9.5 0 0 0 0 19c1.5 0 2.5-1 2.5-2.3 0-1.6-1.3-2.2-1.3-3.4 0-1 .8-1.8 2-1.8h2.3c2.2 0 4-1.8 4-4C21.5 5.6 17.2 2.5 12 2.5Z" />
          <circle cx="7" cy="11" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="9.8" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "mobile":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.6">
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <path d="M11 18.5h2" strokeLinecap="round" />
        </svg>
      );
    case "wand":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="m4 20 10-10M14.5 4.5 15 3l.5 1.5L17 5l-1.5.5L15 7l-.5-1.5L13 5l1.5-.5ZM19.5 10.5 20 9l.5 1.5L22 11l-1.5.5L20 13l-.5-1.5L18 11l1.5-.5ZM8 4l.5 1.5L10 6l-1.5.5L8 8l-.5-1.5L6 6l1.5-.5L8 4Z" />
          <path d="m12.5 11.5 3 3" />
        </svg>
      );
    case "brain":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4.5a3 3 0 0 0-5.7-1.3A3 3 0 0 0 4 8.4 3.2 3.2 0 0 0 4.7 13 3 3 0 0 0 8 19.5c1 0 1.9-.5 2.4-1.3.5.8 1.4 1.3 2.4 1.3a3 3 0 0 0 3.3-6.5 3.2 3.2 0 0 0 .7-4.6 3 3 0 0 0-2.3-5.2c-.4 0-.8.1-1.1.2" />
          <path d="M12 4.5v14" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M12 2.5 20 6v6c0 5-3.4 8.3-8 9.5C7.4 20.3 4 17 4 12V6l8-3.5Z" />
          <path d="m8.8 12 2.3 2.3 4.1-4.6" strokeLinecap="round" />
        </svg>
      );
    case "sparkle":
    default:
      return <Sparkle size={size} />;
  }
}

/* decorative 3D isometric SVG cluster (from the reference template) */
export function DecoShapes({ width = 113 }: { width?: number }) {
  return (
    <div className="at-about-svg-wrap" style={{ position: "relative", width, height: (width * 68) / 113 }}>
      <svg xmlns="http://www.w3.org/2000/svg" width={(width * 57) / 113} height={(width * 91) / 113} viewBox="0 0 57 91" fill="none" style={{ position: "absolute", left: 0, top: (width * 34) / 113 }}>
        <path opacity="0.1" d="M0 0L56.4024 33.572V90.336L0 56.46V0Z" fill="#515151" />
      </svg>
      <svg xmlns="http://www.w3.org/2000/svg" width={width} height={(width * 68) / 113} viewBox="0 0 113 68" fill="none" style={{ position: "absolute", left: 0, top: (width * 40) / 113 }}>
        <path opacity="0.3" d="M0 33.876L56.4024 0L112.805 33.876V34.1294L56.4024 68.0054L0 34.1294V33.876Z" fill="#515151" />
      </svg>
      <svg xmlns="http://www.w3.org/2000/svg" width={(width * 57) / 113} height={(width * 91) / 113} viewBox="0 0 57 91" fill="none" style={{ position: "absolute", left: (width * 56) / 113, top: (width * 34) / 113 }}>
        <path opacity="0.2" d="M56.4009 0L8.7738e-05 33.5367V90.2413L56.4009 56.4008V0Z" fill="#515151" />
      </svg>
    </div>
  );
}
