import React from 'react';

interface AcademyLogoProps {
  className?: string;
}

export default function AcademyLogo({ className = 'w-11 h-11' }: AcademyLogoProps) {
  return (
    <img
      src="/logo.png"
      alt="Ravi Chandra CA Academy Logo"
      className={`${className} transition-all duration-300 object-contain`}
    />
  );
}

