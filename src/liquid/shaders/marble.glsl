// Coarse pass. x: the marble. yz: how far the paint has been pushed here, in CSS px. w: how steep the marble is, per CSS px.
uniform vec2 uSize, uGrid, uFlowGrid;
uniform float uTime, uZoom, uSeed, uScale, uWarp, uText, uMix, uUnit;
uniform sampler2D uSdf, uFlow;
out vec4 color;

// Domain warp: push the plane around with its own sines, a few times over.
float marble(vec2 p) {
  for (int i = 1; i < 8; i++) {
    float k = float(i);
    p += vec2(sin(p.y * k * .9 + uTime * .31 + uSeed * k),
              cos(p.x * k * .8 - uTime * .24 + uSeed * 1.7 * k)) * uWarp / k;
  }
  return .5 * (sin(p.x * .95) + sin(p.y * .85 + 1.)) + .06 * sin(p.x * 3.1 + p.y * 2.3);
}

void main() {
  vec2 px = gl_FragCoord.xy / uGrid * uSize;
  vec2 push = smoothRead(uFlow, px / uSize, uFlowGrid).xy;
  push /= 1. + length(push) / 420.;
  // The lettering is real text and does not move, so paint next to it holds on. How far it may slide
  // grows with the distance to the letters, so a hard push never crushes it against them.
  if (uText > 0.) {
    vec2 words = texture(uSdf, px / uSize).rg;
    float room = SQUEEZE * max(0., mix(words.r, words.g, uMix) * uUnit - 5.);
    push *= room / (room + length(push) + 1e-3);
  }
  float f = marble((px - push - .5 * uSize) / 230. * uScale / uZoom);
  color = vec4(f, -push, length(vec2(dFdx(f), dFdy(f)) * uGrid / uSize));
}
