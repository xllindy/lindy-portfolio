import React, { useState } from 'react';
import { image } from '../utils/image';

const navItems = [
  ['about', 'About me'],
  ['projects', 'Projects'],
  ['contact', 'Contact me'],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <a href="#home" aria-label="Lindy Rutten home">
        <img src={image('logo')} alt="LR botanical monogram" />
      </a>

      <button
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>

      <nav id="navigation" className={open ? 'is-open' : ''} aria-label="Main navigation">
        {navItems.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
