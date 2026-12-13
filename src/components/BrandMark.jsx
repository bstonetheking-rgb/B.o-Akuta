export default function BrandMark({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="25"
          rx="7"
          stroke={light ? '#FFFFFF' : '#101D25'}
          strokeWidth="1.6"
        />
        <path
          d="M14 7V21M8.5 11.5H19.5M8.5 11.5L7 16.2C7 17.2 7.8 18 8.8 18C9.8 18 10.6 17.2 10.6 16.2L9.1 11.5M19.5 11.5L18 16.2C18 17.2 18.8 18 19.8 18C20.8 18 21.6 17.2 21.6 16.2L20.1 11.5M10.5 21H17.5"
          stroke={light ? '#FFFFFF' : '#101D25'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display text-base sm:text-lg font-bold tracking-tight ${
          light ? 'text-white' : 'text-[#101D25]'
        }`}
      >
        B.O Akuta &amp; Co
      </span>
    </span>
  );
}
