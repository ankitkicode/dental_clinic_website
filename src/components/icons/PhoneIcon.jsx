const PhoneIcon = ({ size = 24, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg"
    width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    {...props}>
    <path d="M22 16.92V21a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.05 4.18 2 2 0 0 1 4 2h4.09a2 2 0 0 1 2 1.72c.12.81.36 1.61.7 2.34a2 2 0 0 1-.45 2.11L9 10a16 16 0 0 0 6 6l1.83-1.34a2 2 0 0 1 2.11-.45c.73.34 1.53.58 2.34.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
export default PhoneIcon;
