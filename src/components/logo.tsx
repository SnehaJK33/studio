import * as React from 'react';

const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
    {...props}
  >
    <path d="M12 2c3.866 0 7 3.134 7 7 0 3.162-2.023 5.865-4.86 6.663" />
    <path d="M12 2c-3.866 0-7 3.134-7 7 0 3.162 2.023 5.865 4.86 6.663" />
    <path d="M12 22c-3.866 0-7-3.134-7-7 0-3.162 2.023-5.865 4.86-6.663" />
    <path d="M12 22c3.866 0 7-3.134 7-7 0-3.162-2.023-5.865-4.86-6.663" />
    <path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
  </svg>
);

export default Logo;
