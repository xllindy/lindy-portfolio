import React from 'react';
import Header from './Header';
import Decoration from './Decoration';
import { image } from '../utils/image';

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <Header />
      <Decoration name="mint-strokes.png" className="hero-mint" />
      <Decoration name="mint-dab.png" className="hero-dab" />
      <Decoration name="sketch-branch.png" className="hero-branch" />
      <Decoration name="watercolor-composition.png" className="hero-paint" />
      <img className="cloud" src={image('cloud')} alt="" />

      <div className="hero-heading">
        <p>
          Design <span>✳</span> Develop <span>✳</span> Innovation
        </p>
        <h1 id="hero-title">
          <span>Lindy</span>Rutten
        </h1>
      </div>

      <img className="landscape" src={image('landscape')} alt="" />
      <a className="scroll" href="#about">
        Scroll<span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
