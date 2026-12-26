// Side-view shoe drawings, toe to the right, ground at y=205 in a 400x240 box.
let shoeNo = 0;
function shoe(style, [, a, b, s]) {
  const id = 'u' + (++shoeNo);
  const lace = (pts, c = '#fff') => pts.map(([x, y, x2, y2]) =>
    `<path d="M${x} ${y}L${x2} ${y2}" stroke="#0003" stroke-width="8" stroke-linecap="round" transform="translate(1 3)"/><path d="M${x} ${y}L${x2} ${y2}" stroke="${c}" stroke-width="6.5" stroke-linecap="round"/>`).join('');
  const stitch = d => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  const seam = d => `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2.2"/>`;
  const f = (d, c) => `<path d="${d}" fill="${c}"/>`;
  // upper shape + details clipped to it, with a shadow along the bottom and light along the top
  const upper = (d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath>${f(d, a)}<g clip-path="url(#${id})">${inner}
    <path d="M30 210V150C120 176 220 168 380 158V210Z" fill="#000" opacity=".13"/>
    <path d="${d}" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="5"/></g>`;
  const dress = `${f('M44 186H114L110 205H48Z', s)}${f('M44 170H354C368 178 368 199 352 205H252C194 205 164 191 114 191H44Z', s)}<path d="M48 176H356" stroke="#fff" stroke-opacity=".28" stroke-width="1.6" stroke-dasharray="4 4"/>`;
  const low = 'M48 174C43 140 45 112 55 90C60 81 70 82 78 88C96 101 122 103 144 92L164 77C170 73 177 74 183 79L244 122C262 134 290 137 316 143C346 150 360 160 360 174Z';
  const cup = `${f('M40 184C38 174 42 168 50 168H352C370 170 374 184 367 197C363 204 353 205 342 205H62C46 205 41 197 40 184Z', s)}${f('M41 190H371C369 200 362 205 342 205H62C48 205 42 199 41 190Z', '#0000001f')}<path d="M48 178H362" stroke="#000" stroke-opacity=".2" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  const lowBits = f('M40 176V84L58 88C58 126 74 146 98 176Z', b) + f('M130 176L156 118L180 126L158 176Z', b) + f('M188 176L206 134L226 141L212 176Z', b)
    + f('M286 176C286 154 300 142 322 140L370 160V176Z', '#00000018') + seam('M286 176C286 154 300 142 322 140');
  const art = {
    sneaker: () => f('M136 102L156 58C162 50 176 52 182 60L204 98Z', b) + cup + upper(low, lowBits + f('M146 92L172 68L256 126L238 146Z', '#0000001c') + stitch('M150 98L236 150L262 132'))
      + lace([[166, 104, 184, 80], [184, 116, 202, 92], [202, 128, 220, 105], [220, 139, 238, 118]], b === '#c98d55' ? '#fff' : b),
    velcro: () => f('M136 102L156 58C162 50 176 52 182 60L204 98Z', b) + cup + upper(low, lowBits + stitch('M150 98L236 150L262 132'))
      + [[146, 128, 172, 74], [196, 148, 222, 104]].map(([x, y, X, Y]) => `<path d="M${x} ${y}L${X} ${Y}" stroke="#0003" stroke-width="28" stroke-linecap="round" transform="translate(3 3)"/><path d="M${x} ${y}L${X} ${Y}" stroke="${b}" stroke-width="26" stroke-linecap="round"/><path d="M${x} ${y}L${X} ${Y}" stroke="#fff" stroke-opacity=".5" stroke-width="16" stroke-linecap="round" stroke-dasharray="2 5" fill="none" opacity=".5"/>`).join(''),
    runner: () => f('M132 100L148 54C156 46 172 50 178 58L204 98Z', b)
      + f('M32 176C26 156 42 148 60 156C120 176 180 166 230 160C290 154 344 158 374 152C388 160 382 186 364 198C354 205 342 205 330 205H72C46 205 36 196 32 176Z', s)
      + f('M40 192C120 200 200 176 376 178C370 196 356 205 330 205H72C54 205 44 200 40 192Z', b) + f('M96 205L106 198H150L160 205ZM214 205L222 199H268L278 205Z', '#0004')
      + upper('M46 160C38 130 40 100 48 78C54 68 66 74 74 84C92 98 118 100 140 88L160 72C168 68 176 70 182 76L240 118C262 132 292 134 320 138C350 143 370 148 374 156C330 160 280 156 230 162C180 168 110 176 46 160Z',
        `<g stroke="#fff" stroke-opacity=".3" stroke-width="2">${range(0, 13).map(i => `<path d="M${186 + i * 14} 170L${206 + i * 14} 90"/>`).join('')}</g>`
        + f('M30 180V70L52 74C56 116 84 140 116 176Z', b) + f('M112 176C140 150 166 130 186 96L206 110C194 138 176 158 164 176Z', '#fff') + f('M318 176C316 152 330 140 352 138L384 150V176Z', b)
        + f('M144 88L168 64L250 122L234 142Z', '#0000001c'))
      + lace([[164, 100, 182, 76], [182, 112, 200, 88], [200, 124, 218, 101], [217, 134, 235, 114]]),
    hightop: () => f('M136 60L150 22C158 14 172 18 176 28L190 84Z', b) + cup
      + upper('M56 174C52 130 56 80 60 40C90 48 128 46 158 34C164 62 176 98 208 118C240 136 280 134 316 142C346 149 360 160 360 174Z',
        f('M40 176V30L76 42C72 90 74 130 84 176Z', '#0000001f') + f('M134 40L160 28C166 70 184 104 226 126L206 146C164 124 142 90 134 40Z', '#0000001c') + stitch('M128 44C136 96 160 130 204 150L236 132') + stitch('M80 46C76 92 78 132 88 172'))
      + f('M296 170C294 150 306 140 322 142C350 150 362 158 364 170Z', s) + seam('M296 170C294 150 306 140 322 142') + `<path d="M44 185H370" stroke="${a}" stroke-width="4"/>`
      + lace([[140, 64, 164, 54], [147, 84, 171, 72], [158, 104, 181, 89], [174, 121, 195, 104], [194, 135, 213, 117]], b),
    derby: () => f('M132 100L158 66C166 60 178 64 184 72L204 104Z', b) + dress
      + upper('M48 174C42 138 46 108 57 90C84 106 118 107 146 90L168 77C178 73 186 78 194 87C222 118 262 130 306 138C346 146 364 158 361 174Z',
        f('M40 176V84L62 90C64 128 88 146 124 176Z', b) + f('M138 94L172 70L228 116C216 136 198 146 170 146C152 134 142 114 138 94Z', '#00000026') + stitch('M140 98C146 122 156 138 172 142C196 144 212 134 222 118') + seam('M282 176C278 156 288 142 304 137') + stitch('M288 176C284 158 293 146 309 140'))
      + lace([[162, 108, 176, 86], [178, 118, 192, 98], [195, 127, 208, 109]], '#1a1210'),
    loafer: () => dress + f('M70 112C100 104 150 100 204 112L160 130H90Z', '#0005')
      + upper('M48 174C41 142 46 116 58 98C80 118 122 126 164 113C180 100 194 98 208 106C240 124 270 132 310 140C346 148 364 160 361 174Z',
        f('M40 176V90L62 100C62 132 80 150 104 176Z', b) + seam('M218 116C258 146 300 150 350 150') + stitch('M222 124C262 153 300 157 348 156')
        + f('M168 104C186 128 190 150 186 180H224C228 150 224 126 210 102Z', b) + f('M187 142L222 138L223 152L189 156Z', '#0005')),
    boot: () => f('M50 170H354C372 174 374 188 368 205H350L344 198H322L316 205H290L284 198H262L256 205H228L222 196H122L116 205H52C46 196 46 180 50 170Z', s) + f('M140 32L150 12H162L166 32Z', b) + f('M58 34L52 12H66L74 36Z', b)
      + upper('M54 174C56 120 50 72 56 28C90 38 130 36 162 26C163 60 168 88 188 106C214 126 260 130 304 136C346 144 362 158 361 174Z',
        f('M86 30L140 28C140 70 134 102 118 122C100 104 90 70 86 30Z', b) + `<g stroke="#fff" stroke-opacity=".16" stroke-width="2">${range(0, 7).map(i => `<path d="M${90 + i * 7} 30V120"/>`).join('')}</g>` + seam('M118 122C124 142 124 160 120 176') + seam('M188 106C168 112 140 120 118 122') + stitch('M190 113C170 119 146 126 122 129')),
    heel: () => f('M58 108C88 118 104 130 106 146C94 164 87 184 85 205H70C71 172 66 140 58 108Z', s) + f('M68 70C120 90 200 112 262 146C230 160 190 150 150 122Z', b)
      + upper('M56 54C48 82 50 106 61 120C112 130 160 170 214 193C250 205 320 205 364 203C374 200 370 190 357 186C322 174 292 160 268 143C240 160 198 146 160 116C124 86 88 78 56 54Z',
        f('M40 50H60C64 90 84 112 118 140L60 130Z', b)) + `<path d="M61 121C112 131 160 171 214 194C250 206 320 206 366 203" fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round"/>`,
    sandal: () => f('M58 176C48 118 70 92 112 98C152 105 178 130 216 142L206 160C170 148 142 122 110 116C84 114 78 136 88 178Z', a) + `<path d="M66 170C58 124 76 100 112 106C150 113 176 136 210 149" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-dasharray="5 4"/>` + f('M42 184C40 172 48 168 60 170C140 180 230 186 352 176C370 176 372 196 354 205H60C46 205 42 196 42 184Z', s)
      + f('M42 180C41 171 48 168 60 170C140 180 230 186 352 176C362 176 366 181 366 187C240 197 140 192 42 184Z', b)
      + upper('M190 190C194 138 252 116 296 136C322 150 334 168 336 186C290 192 240 194 190 190Z', stitch('M200 190C206 146 254 126 292 144C314 154 324 170 326 186') + seam('M244 194C246 164 256 142 272 128'))
      + `<rect x="126" y="104" width="22" height="24" rx="4" transform="rotate(24 137 116)" fill="none" stroke="#d9c27a" stroke-width="4.5"/>`
  }[style];
  return `<ellipse cx="206" cy="206" rx="176" ry="8" fill="#000" opacity=".2"/>${art()}`;
}
const shoeSvg = (p, c = 0) => p.photo ? `<img src="${p.photo}" alt="${p.name} in ${p.colours[c][0].toLowerCase()}" width="900" height="720" loading="lazy">`
  : `<svg viewBox="20 0 370 226" role="img" aria-label="${p.name} in ${p.colours[c][0].toLowerCase()}">${shoe(p.style, p.colours[c])}</svg>`;
