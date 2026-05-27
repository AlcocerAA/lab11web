"use client";

import React from 'react';

export default function Button({ children, onClick, className = '', variant = 'primary' }) {
  const base = 'inline-flex items-center gap-2 px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition';
  const variants = {
    primary:
      'bg-gradient-to-r from-indigo-600 to-pink-500 text-white shadow-lg hover:from-indigo-500 hover:to-pink-400 focus:ring-indigo-400',
    ghost:
      'bg-white text-indigo-600 ring-1 ring-gray-200 hover:bg-gray-50 focus:ring-indigo-300',
  };

  function handleClick(e) {
    if (typeof onClick === 'function') return onClick(e);
    // Acción por defecto en cliente
    alert('Nuevo usuario — acción de ejemplo');
  }

  return (
    <button onClick={handleClick} className={`${base} ${variants[variant] || variants.primary} ${className} neon-btn`}>
      {children}
    </button>
  );
}
