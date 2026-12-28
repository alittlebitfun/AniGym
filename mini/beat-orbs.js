// Each lane reuses one image. Gradients and repeated arcs stay inside
// the image document, isolated from the SVG coach and the other notes.
function energyOrb(gold){
 const [core,inner,edge,flare,plume,glint]=gold
  ?['#fffef7','#ffed41','#f06a00','#ffbe10','#ff7e00','#fffb9d']
  :['#0b0327','#36117d','#6914bd','#bf43ff','#ac2cff','#ffafff']
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
  <defs>
   <radialGradient id="orb">
    <stop offset=".22" stop-color="${core}"/>
    <stop offset=".5" stop-color="${inner}"/>
    <stop offset=".8" stop-color="${flare}"/>
    <stop offset="1" stop-color="${edge}"/>
   </radialGradient>
   <linearGradient id="stream" x2=".78" y2=".76">
    <stop stop-color="${plume}"/>
    <stop offset=".54" stop-color="${glint}"/>
    <stop offset=".78" stop-color="white"/>
    <stop offset="1" stop-color="${flare}"/>
   </linearGradient>
   <g id="arc">
    <path fill="url(#stream)" d="M9 46C12 12 55-7 81 26 63 11 35 15 29 38 28 31 31 26 34 23 23 27 15 34 9 46Z"/>
    <path fill="${edge}" d="M17 47C28 23 39 18 54 21 33 24 32 44 21 52L25 42Z" opacity=".7"/>
    <path fill="white" d="M23 27Q37 7 63 15 40 14 23 27Z"/>
   </g>
  </defs>
  <circle cx="48" cy="48" r="44" fill="#231438" stroke="white" stroke-width="4"/>
  <circle cx="48" cy="48" r="40" fill="url(#orb)" stroke="${glint}" stroke-width="2"/>
  <g transform="${gold?'translate(96 0) scale(-1 1)':'rotate(0)'}">
   <use href="#arc"/>
   <use href="#arc" transform="rotate(180 48 48)"/>
   <path fill="url(#stream)" d="M14 55Q40 81 75 33C62 65 31 85 14 55Z"/>
  </g>
  ${gold
   ?'<path fill="white" d="M48 16Q51 44 75 48 52 50 48 80 45 52 20 48 44 45 48 16Z"/>'
   :'<path fill="#201049" d="M65 42C58 31 44 32 38 40 34 47 37 55 42 57 24 55 28 29 48 29 57 29 64 35 65 42Z"/>'}
  <path fill="white" d="M23 15Q24 24 33 25 24 26 23 36 21 26 13 25 22 23 23 15ZM73 54Q74 61 81 62 74 63 73 70 72 63 65 62 72 61 73 54Z"/>
 </svg>`
 return `<img class="beatOrb" alt="" draggable="false" width="100%" height="100%" src="data:image/svg+xml,${encodeURIComponent(svg.replace(/>\s+</g,'><'))}">`
}
const violet=energyOrb(false),amber=energyOrb(true)
export function orb(side){return side===1?violet:amber}
