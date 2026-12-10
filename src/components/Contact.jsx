import React from 'react';
import Decoration from './Decoration';

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <Decoration name="flowers-left.png" className="contact-flowers left" />
      <Decoration name="flowers-right.png" className="contact-flowers right" />
      <Decoration name="floral-watercolor.jpg" className="contact-floral" />
      <Decoration name="peach-wash.png" className="contact-wash" />
      <Decoration name="gold-wash.png" className="contact-gold" />

      <h2 className="eyebrow">Contact me</h2>
      <div className="contact-content">
        <h3>Neem contact op voor samenwerking:</h3>
        <a href="tel:+31610743138">
          <span aria-hidden="true">☎</span> TEL: 06-10743138
        </a>
        <a href="mailto:lindyrutten@home.nl">
          <span aria-hidden="true">✉</span> MAIL: lindyrutten@home.nl
        </a>
        <p className="linkedin">
          <span aria-hidden="true">in</span> LinkedIn: @Lindyy
        </p>
      </div>
      <a className="back-top" href="#home">
        Back to top ↑
      </a>
    </footer>
  );
}
