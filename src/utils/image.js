const originals = {
  landscape: 'mountains-large.png',
  portrait: 'portrait-original.png',
};

export function image(name) {
  return `${import.meta.env.BASE_URL}images/${originals[name] || (name.includes('.') ? name : `${name}.webp`)}`;
}
