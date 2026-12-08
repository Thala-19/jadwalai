const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}

function Svg({ children, size = 20, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...base}
      {...rest}
    >
      {children}
    </svg>
  )
}

export const CalendarIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="4.5" width="18" height="16" rx="3" />
    <path d="M3 9.5h18M8 2.8v3.4M16 2.8v3.4" />
    <path d="M7.5 13.5h2M11 13.5h2M14.5 13.5h2M7.5 17h2M11 17h2" />
  </Svg>
)

export const GridIcon = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
  </Svg>
)

export const ListIcon = (p) => (
  <Svg {...p}>
    <path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12" />
    <circle cx="4" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="4" cy="12" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="4" cy="17.5" r="1.1" fill="currentColor" stroke="none" />
  </Svg>
)

export const ChatIcon = (p) => (
  <Svg {...p}>
    <path d="M20.5 11.6c0 4.2-3.8 7.6-8.5 7.6-1 0-2-.15-2.9-.43L4.5 20.5l1.2-3.6C4.3 15.5 3.5 13.6 3.5 11.6 3.5 7.4 7.3 4 12 4s8.5 3.4 8.5 7.6Z" />
  </Svg>
)

export const UsersIcon = (p) => (
  <Svg {...p}>
    <circle cx="9" cy="8.5" r="3.4" />
    <path d="M2.8 19.5c.5-3.2 3.1-5.3 6.2-5.3s5.7 2.1 6.2 5.3" />
    <path d="M16.2 5.6a3.2 3.2 0 0 1 0 6.1M18 14.6c2.2.4 3.8 2.2 4.2 4.9" />
  </Svg>
)

export const HistoryIcon = (p) => (
  <Svg {...p}>
    <path d="M3.6 12a8.4 8.4 0 1 0 2.6-6.1" />
    <path d="M3.2 4.4v4.2h4.2" />
    <path d="M12 7.8V12l3 1.9" />
  </Svg>
)

export const SettingsIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 14.4a1.6 1.6 0 0 0 .32 1.77l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.6 1.6 0 0 0-1.77-.32 1.6 1.6 0 0 0-.97 1.46v.17a2 2 0 1 1-4 0v-.09a1.6 1.6 0 0 0-1.05-1.46 1.6 1.6 0 0 0-1.77.32l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.6 1.6 0 0 0 .32-1.77 1.6 1.6 0 0 0-1.46-.97H3a2 2 0 1 1 0-4h.17A1.6 1.6 0 0 0 4.6 8.9a1.6 1.6 0 0 0-.32-1.77l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.6 1.6 0 0 0 1.77.32H9a1.6 1.6 0 0 0 .97-1.46V3a2 2 0 1 1 4 0v.17a1.6 1.6 0 0 0 .97 1.46 1.6 1.6 0 0 0 1.77-.32l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.6 1.6 0 0 0-.32 1.77V9a1.6 1.6 0 0 0 1.46.97h.17a2 2 0 1 1 0 4h-.17a1.6 1.6 0 0 0-1.46.97Z" />
  </Svg>
)

export const SearchIcon = (p) => (
  <Svg {...p}>
    <circle cx="10.8" cy="10.8" r="6.6" />
    <path d="m15.7 15.7 4.3 4.3" />
  </Svg>
)

export const BellIcon = (p) => (
  <Svg {...p}>
    <path d="M18 8.6a6 6 0 1 0-12 0c0 5.2-2 6.7-2 6.7h16s-2-1.5-2-6.7Z" />
    <path d="M13.7 19a2 2 0 0 1-3.4 0" />
  </Svg>
)

export const PlusIcon = (p) => (
  <Svg {...p}>
    <path d="M12 5v14M5 12h14" strokeWidth="2.2" />
  </Svg>
)

export const ClockIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M12 7.4V12l3.2 2" />
  </Svg>
)

export const PinIcon = (p) => (
  <Svg {...p}>
    <path d="M19 10.4c0 5.1-7 10.3-7 10.3S5 15.5 5 10.4a7 7 0 1 1 14 0Z" />
    <circle cx="12" cy="10.2" r="2.5" />
  </Svg>
)

export const DotIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4.4" fill={color} />
  </svg>
)

export const SparkIcon = ({ size = 18, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...rest}>
    <path d="M12 2.6l1.9 5.6a4 4 0 0 0 2.5 2.5l5.6 1.9-5.6 1.9a4 4 0 0 0-2.5 2.5L12 22.6l-1.9-5.6a4 4 0 0 0-2.5-2.5L2 12.6l5.6-1.9a4 4 0 0 0 2.5-2.5L12 2.6Z" />
  </svg>
)

export const CheckIcon = (p) => (
  <Svg {...p}>
    <path d="m4.5 12.5 4.6 4.6L19.5 6.8" strokeWidth="2.1" />
  </Svg>
)

export const ChevronDown = (p) => (
  <Svg {...p}>
    <path d="m6 9.5 6 6 6-6" />
  </Svg>
)

export const ChevronRight = (p) => (
  <Svg {...p}>
    <path d="m9.5 5.5 6 6.5-6 6.5" />
  </Svg>
)

export const MicIcon = (p) => (
  <Svg {...p}>
    <rect x="9" y="2.8" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.2M9 21.2h6" />
  </Svg>
)

export const SendIcon = (p) => (
  <Svg {...p}>
    <path d="M21 3.5 10.4 14.1M21 3.5l-6.6 17-3.9-6.4L3.5 10.2 21 3.5Z" />
  </Svg>
)

export const PenIcon = (p) => (
  <Svg {...p}>
    <path d="M15.6 4.1a2.2 2.2 0 0 1 3.1 3.1L7.9 18 3.6 19.4 5 15.1 15.6 4.1Z" />
  </Svg>
)

export const AlertIcon = (p) => (
  <Svg {...p}>
    <path d="M10.6 3.9 2.9 17.2a1.7 1.7 0 0 0 1.5 2.5h15.2a1.7 1.7 0 0 0 1.5-2.5L13.4 3.9a1.6 1.6 0 0 0-2.8 0Z" />
    <path d="M12 9v4.2M12 16.4h.01" />
  </Svg>
)
