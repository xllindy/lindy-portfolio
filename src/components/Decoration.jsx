import React from 'react';
import { image } from '../utils/image';

export default function Decoration({ name, className = '' }) {
  return <img className={`decoration ${className}`} src={image(name)} alt="" aria-hidden="true" />;
}
