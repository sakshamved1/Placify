import React from 'react';

const PlacifyMark = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <rect x="1" y="1" width="38" height="38" rx="13" fill="#5945A4" />
    <path
      d="M12 29V11h7a6.25 6.25 0 1 1 0 12.5H12"
      stroke="#FFFFFF"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m19 11 6-5.3"
      stroke="#D8CCFF"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <circle cx="27.3" cy="5.9" r="2" fill="#D8CCFF" />
  </svg>
);

export default PlacifyMark;
