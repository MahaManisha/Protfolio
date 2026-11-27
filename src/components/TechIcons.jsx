import React from 'react';

// Crisp technology icons in Electric Coral and Pearl White
export const ReactIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="-11.5 -10.232 23 20.463" fill="none" className={className}>
    <circle cx="0" cy="0" r="2.05" fill="#FF634E" />
    <g stroke="#FF634E" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

export const NodeIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FF9A80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" />
    <path d="M12 12l9-5" />
    <path d="M12 12v10" />
    <path d="M12 12L3 7" />
  </svg>
);

export const JavaIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FF634E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
    <line x1="6" y1="1" x2="6" y2="4" />
    <line x1="10" y1="1" x2="10" y2="4" />
    <line x1="14" y1="1" x2="14" y2="4" />
  </svg>
);

export const PythonIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FF9A80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2c5 0 5 2 5 2v3h-5v1h7s3 0 3 5-2 5-2 5h-2v-3s0-2-2-2h-5v-1h5V5s0-3-4-3H8S3 2 3 7v2h5v1H2s-2 0-2 4 1 5 1 5h3v-3s0-2 2-2h5v1H6v2s0 3 4 3h2" />
    <circle cx="8" cy="5" r="1" fill="#FF634E" />
    <circle cx="16" cy="19" r="1" fill="#FF634E" />
  </svg>
);

export const SpringIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FF634E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 21 2c-1.5 4.5-2 6-3.1 11.8A7 7 0 0 1 11 20z" />
    <path d="M2 21c0-4 3-7 7-7" />
  </svg>
);

export const MongoIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FF9A80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2C9 6 6 10 6 15c0 4 3 7 6 7s6-3 6-7c0-5-3-9-6-13z" />
    <line x1="12" y1="2" x2="12" y2="22" />
  </svg>
);

export const GitHubBadgeIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#F4F1EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const AIMLIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FF634E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    <circle cx="12" cy="12" r="3" fill="#FF9A80" fillOpacity="0.6" />
  </svg>
);
