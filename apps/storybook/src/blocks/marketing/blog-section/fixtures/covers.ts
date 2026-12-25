/** A gradient drawn as an inline SVG, so the stories load no remote image. */
export const gradientCover = (from: string, via: string, to: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset=".5" stop-color="${via}"/><stop offset="1" stop-color="${to}"/></linearGradient><radialGradient id="b" cx=".7" cy=".3" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="800" height="500" fill="url(#a)"/><rect width="800" height="500" fill="url(#b)"/><path d="M0 380 C200 260 360 460 560 330 S760 300 800 340 V500 H0Z" fill="#000" fill-opacity=".18"/></svg>`,
  )}`
