import React from 'react'

// Minimal outline icon set (24x24 viewBox). Colors follow the surrounding
// text color via `currentColor`, so they work in both light and dark mode.
const Icon = ({ children, className = "w-5 h-5", filled = false, strokeWidth = 1.6 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
)

export const SearchIcon = (props) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </Icon>
)

export const MoonIcon = (props) => (
  <Icon {...props}>
    <path d="M20.5 14.2A8.5 8.5 0 019.8 3.5a8.5 8.5 0 1010.7 10.7z" />
  </Icon>
)

export const SunIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.6 4.6L6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
  </Icon>
)

export const MenuIcon = (props) => (
  <Icon {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
)

export const CloseIcon = (props) => (
  <Icon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
)

export const HeartIcon = (props) => (
  <Icon {...props}>
    <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 018.8 6c1.3 0 2.5.6 3.2 1.7C12.7 6.6 13.9 6 15.2 6a4.3 4.3 0 014.3 4.3c0 5.6-7.5 10.2-7.5 10.2z" />
  </Icon>
)

export const BookmarkIcon = (props) => (
  <Icon {...props}>
    <path d="M6.5 4.5h11a1 1 0 011 1V20l-6.5-4.2L5.5 20V5.5a1 1 0 011-1z" />
  </Icon>
)

export const CommentIcon = (props) => (
  <Icon {...props}>
    <path d="M4.5 5.5h15a1 1 0 011 1v9.5a1 1 0 01-1 1H12l-4.5 3.5V17h-3a1 1 0 01-1-1V6.5a1 1 0 011-1z" />
  </Icon>
)
