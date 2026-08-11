import {html, nothing, svg} from 'lit';
import {hashCode, getRandomColor} from '../../utils';

const ELEMENTS = 64;
const SIZE = 80;
const maskId = 'm_pixel';

const generateColors = (name: string, colors: string[]) => {
  const numFromName = hashCode(name);
  const range = colors?.length;

  const colorList = Array.from({length: ELEMENTS}, (_, i) => getRandomColor(numFromName % (i + 1), colors, range));

  return colorList;
};

const pixel = (name: string, colors: string[], square = false, size = 80, width = 0, height = 0) => {
  const pixelColors = generateColors(name, colors);

  return html`
    <svg
      viewBox="0 0 ${SIZE} ${SIZE}"
      fill="none"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      width="${width > 0 ? width : size}"
      height="${height > 0 ? height : size}"
    >
      <mask id="${maskId}" mask-type="alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="${SIZE}" height="${SIZE}">
        <rect width="${SIZE}" height="${SIZE}" rx=${square ? nothing : SIZE * 2} fill="#FFFFFF" />
      </mask>
      <g mask="url(#${maskId})">
        <rect width="10" height="10" fill="${pixelColors[0]}" />
        <rect x="20" width="10" height="10" fill="${pixelColors[1]}" />
        <rect x="40" width="10" height="10" fill="${pixelColors[2]}" />
        <rect x="60" width="10" height="10" fill="${pixelColors[3]}" />
        <rect x="10" width="10" height="10" fill="${pixelColors[4]}" />
        <rect x="30" width="10" height="10" fill="${pixelColors[5]}" />
        <rect x="50" width="10" height="10" fill="${pixelColors[6]}" />
        <rect x="70" width="10" height="10" fill="${pixelColors[7]}" />
        ${[8, 9, 10, 11, 12, 13].map(i => svg`<rect y="${(i % 7) * 10}" width="10" height="10" fill="${pixelColors[i]}" />`)}
        <rect y="70" width="10" height="10" fill="${pixelColors[14]}" />
        ${[15, 16, 17, 18, 19, 20].map(i => svg`<rect x="20" y="${(i % 7) * 10}" width="10" height="10" fill="${pixelColors[i]}" />`)}
        <rect x="20" y="70" width="10" height="10" fill="${pixelColors[21]}" />
        ${[22, 23, 24, 25, 26, 27].map(i => svg`<rect x="40" y="${(i % 7) * 10}" width="10" height="10" fill="${pixelColors[i]}" />`)}
        <rect x="40" y="70" width="10" height="10" fill="${pixelColors[28]}" />
        ${[29, 30, 31, 32, 33, 34].map(i => svg`<rect x="60" y="${(i % 7) * 10}" width="10" height="10" fill="${pixelColors[i]}" />`)}
        <rect x="60" y="70" width="10" height="10" fill="${pixelColors[35]}" />
        ${[36, 37, 38, 39, 40, 41].map(i => svg`<rect x="10" y="${(i % 7) * 10}" width="10" height="10" fill="${pixelColors[i]}" />`)}
        <rect x="10" y="70" width="10" height="10" fill="${pixelColors[42]}" />
        ${[43, 44, 45, 46, 47, 48].map(i => svg`<rect x="30" y="${(i % 7) * 10}" width="10" height="10" fill="${pixelColors[i]}" />`)}
        <rect x="30" y="70" width="10" height="10" fill="${pixelColors[49]}" />
        ${[50, 51, 52, 53, 54, 55].map(i => svg`<rect x="50" y="${(i % 7) * 10}" width="10" height="10" fill="${pixelColors[i]}" />`)}
        <rect x="50" y="70" width="10" height="10" fill="${pixelColors[56]}" />
        ${[57, 58, 59, 60, 61, 62].map(i => svg`<rect x="70" y="${(i % 7) * 10}" width="10" height="10" fill="${pixelColors[i]}" />`)}
        <rect x="70" y="70" width="10" height="10" fill="${pixelColors[63]}" />
      </g>
    </svg>
  `;
};

export default pixel;
