import { html } from '../utils/html.js';

function spread(attributes: Record<string, string>) {
  return Object.entries(attributes)
    .map(([key, value]) => `${key}="${value}"`)
    .join(' ');
}

export const profilePicture = (attributes: Record<string, string> = {}) => html`
  <div class="profile-picture">
    <img
      src="/assets/img/picture.webp"
      width="150"
      height="150"
      alt="Picture of Tom sitting outside and smiling. He is happy you're here!"
      ${spread(attributes)}
    />
  </div>
`;
