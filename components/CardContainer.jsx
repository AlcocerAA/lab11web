import React from 'react';

export default function CardContainer({ children, className = '', title }) {
  return (
    <div className={`rounded-2xl p-4 transition ${className}`}>
      {title && <h3 className="text-base font-semibold text-gray-700 mb-3 pl-2">{title}</h3>}
      <div className="bg-transparent">{children}</div>
    </div>
  );
}
