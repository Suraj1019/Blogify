function ImageIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2V10M20 1v6M17 4h6M2 18l5-5a1.5 1.5 0 0 1 2.1 0l6.4 6.4M13.500 17l2-2a1.500 1.500 0 0 1 2.100 0l3.400 3.400M14 9h.01" />
    </svg>
  );
}

export default ImageIcon;
