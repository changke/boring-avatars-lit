import {html, css, LitElement} from 'lit';
import {customElement, property} from 'lit/decorators.js';

import drawBauhaus from './variants/bauhaus';
import drawBeam from './variants/beam';
import drawMarble from './variants/marble';
import drawPixel from './variants/pixel';
import drawRing from './variants/ring';
import drawSunset from './variants/sunset';

@customElement('boring-avatar')
export class BoringAvatar extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
    }
    :host([auto]) svg {
      width: 100%;
      height: 100%;
    }
  `;

  @property() accessor name = 'Noname';
  @property() accessor variant = 'beam';
  @property({type: Boolean}) accessor square = false;
  @property({type: Number}) accessor size = 80;
  @property({type: Array}) accessor colors: string[] = ['#0a0310', '#49007e', '#ff005b', '#ff7d10', '#ffb238'];

  render() {
    let draw;
    switch (this.variant) {
      case 'marble':
        draw = drawMarble;
        break;
      case 'beam':
        draw = drawBeam;
        break;
      case 'bauhaus':
        draw = drawBauhaus;
        break;
      case 'pixel':
        draw = drawPixel;
        break;
      case 'ring':
        draw = drawRing;
        break;
      case 'sunset':
        draw = drawSunset;
        break;
      default:
        draw = drawBeam;
        break;
    }
    return html`${draw(this.name, this.colors, this.square, this.size)}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'boring-avatar': BoringAvatar;
  }
}
