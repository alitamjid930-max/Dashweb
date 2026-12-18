export function Icon({ name, size = 22 }) {
  const p = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "email":
      return (
        <svg {...p}>
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
          <path d="m3.5 7.5 8.5 5.5 8.5-5.5" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...p}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "telegram":
      return (
        <svg {...p}>
          <path d="m22 2-11 11" />
          <path d="m22 2-7 20-4-9-9-4Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...p}>
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...p}>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      );
    case "up-right":
      return (
        <svg {...p} width={size - 3} height={size - 3}>
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...p} width={size - 4} height={size - 4}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "link":
      return (
        <svg {...p}>
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      );
    case "plus":
      return (
        <svg {...p} width={size - 4} height={size - 4}>
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
      );
    case "trash":
      return (
        <svg {...p} width={size - 4} height={size - 4}>
          <path d="M3 6h18" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case "lock":
      return (
        <svg {...p}>
          <rect x="4" y="11" width="16" height="10" rx="2.5" />
          <path d="M7.5 11V7a4.5 4.5 0 0 1 9 0v4" />
        </svg>
      );
    case "check":
      return (
        <svg {...p} width={size - 4} height={size - 4}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );
    case "grab":
      return (
        <svg {...p} fill="currentColor" stroke="none" width={16} height={16}>
          <circle cx="9" cy="5" r="1.6" />
          <circle cx="15" cy="5" r="1.6" />
          <circle cx="9" cy="12" r="1.6" />
          <circle cx="15" cy="12" r="1.6" />
          <circle cx="9" cy="19" r="1.6" />
          <circle cx="15" cy="19" r="1.6" />
        </svg>
      );
    default:
      return null;
  }
}
