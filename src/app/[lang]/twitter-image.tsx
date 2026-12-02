import { renderOgImage } from "../og";

export const alt = "OK Studio: web and app development agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage();
}
