import {html, nothing} from 'lit';
import {hashCode, getRandomColor} from '../../utils';

const ELEMENTS = 4;
const SIZE = 80;
const maskId = 'm_sunset';

const generateColors = (name: string, colors: string[]) => {
  const numFromName = hashCode(name);
  const range = colors?.length;

  const colorsList = Array.from({length: ELEMENTS}, (_, i) => getRandomColor(numFromName + i, colors, range));

  return colorsList;
};

const sunset = (name: string, colors: string[], square = false, size = 80, width = 0, height = 0) => {
  const sunsetColors = generateColors(name, colors);
  const nameWithoutSpace = name.replace(/\s/g, '');

  return html`
    <svg
      viewBox="0 0 ${SIZE} ${SIZE}"
      fill="none"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      width="${width > 0 ? width : size}"
      height="${height > 0 ? height : size}"
    >
      <mask id="${maskId}" maskUnits="userSpaceOnUse" x="0" y="0" width="${SIZE}" height="${SIZE}">
        <rect width="${SIZE}" height="${SIZE}" rx=${square ? nothing : SIZE * 2} fill="#FFFFFF" />
      </mask>
      <g mask="url(#${maskId})">
        <path fill="url(#gradient_paint0_linear_${nameWithoutSpace})" d="M0 0h80v40H0z" />
        <path fill="url(#gradient_paint1_linear_${nameWithoutSpace})" d="M0 40h80v40H0z" />
      </g>
      <defs>
        <linearGradient
          id="gradient_paint0_linear_${nameWithoutSpace}"
          x1="${SIZE / 2}"
          y1="0"
          x2="${SIZE / 2}"
          y2="${SIZE / 2}"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="${sunsetColors[0]}" />
          <stop offset="1" stop-color="${sunsetColors[1]}" />
        </linearGradient>
        <linearGradient
          id="gradient_paint1_linear_${nameWithoutSpace}"
          x1="${SIZE / 2}"
          y1="${SIZE / 2}"
          x2="${SIZE / 2}"
          y2="${SIZE}"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="${sunsetColors[2]}" />
          <stop offset="1" stop-color="${sunsetColors[3]}" />
        </linearGradient>
      </defs>
    </svg>
  `;
};

export default sunset;
