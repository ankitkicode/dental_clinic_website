const ToothIcon = ({ size = 24, color = "currentColor", ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2c3.5 0 6 2.8 6 6.5 0 1.9-.8 3.5-1.7 4.9-.6.9-.9 1.8-1 2.9-.2 1.9.5 4.5-.7 6.2-.6.8-1.7.5-2.2-.3-.8-1.2-1.2-2.5-1.4-3.7-.2-1.3-.3-2.7-1.5-3.7-1.6-1.4-3-3.4-3-6.3C6.5 4.8 9 2 12 2z" />
  </svg>
);

export default ToothIcon;
