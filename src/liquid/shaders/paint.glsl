// Full-size pass: flat, hard-edged bands of paint.
uniform vec2 uSize;
uniform float uDpr, uTime, uBands, uText, uMix, uUnit, uFloor;
uniform vec3 uPaints[5];
uniform sampler2D uSdf, uFineGrid;
out vec4 color;

// One band of paint from a to b. Under a few pixels wide it tapers off to nothing, and its
// neighbours close the gap: no hairlines, and no colour that is not in the theme.
float band(float s, float a, float b, float width, float edge) {
  float h = .5 * (b - a) * clamp((b - a) / width * .625 - .75, 0., 1.);
  float d = abs(s - .5 * (a + b));
  return clamp((h - d) / edge + .5, 0., 1.) - clamp((-h - d) / edge + .5, 0., 1.);
}

// Starts and ends on the darkest colour, so it tiles.
// steep: change of x per pixel around here. On the crest of a fold the pixel's own slope is zero, which would leave dots.
vec3 paint(float x, float steep) {
  float own = length(vec2(dFdx(x), dFdy(x)));
  float w = max(max(own, steep), 2e-4), e = max(1.2 * own, .3 * w), s = fract(x);
  vec3 c = uPaints[0];
  c = mix(c, uPaints[1], band(s, .30, .49, w, e));
  c = mix(c, uPaints[2], band(s, .475, .86, w, e));
  c = mix(c, uPaints[0], band(s, .45, .50, w, e));
  c = mix(c, uPaints[4], band(s, .66, .72, w, e));
  return mix(c, uPaints[3], band(s, .79, .93, w, e));
}

float checker(vec2 p) {
  vec2 w = fwidth(p) + .001;
  vec2 i = 2. * (abs(fract((p - .5 * w) * .5) - .5) - abs(fract((p + .5 * w) * .5) - .5)) / w;
  return .5 - .5 * i.x * i.y;
}

// A checkerboard dance floor under the liquid sky.
vec3 danceFloor(vec3 sky, vec2 at) {
  float horizon = .56 + .014 * sin(at.x * .011 + uTime * .9) + .008 * sin(at.x * .027 - uTime * 1.3);
  float y = at.y / uSize.y - horizon;
  float z = 1. / (max(y, 0.) + .06);
  vec2 grid = vec2((at.x - .5 * uSize.x) / uSize.y * z * 1.5, z * 1.6 + uTime * .35);
  grid += .16 * sin(grid.yx * 1.1 + uTime * .8);
  vec3 tiles = mix(uPaints[0], uPaints[4], checker(grid));
  tiles = mix(tiles, uPaints[1], smoothstep(.16, 0., y));
  float a = fwidth(y);
  return mix(mix(sky, uPaints[0], smoothstep(-.016 - a, -.016, y)), tiles, smoothstep(0., a, y));
}

void main() {
  vec2 px = gl_FragCoord.xy / uDpr;
  px.y = uSize.y - px.y;
  vec4 marble = texture(uFineGrid, px / uSize);
  float f = marble.x, x = f * uBands + 1.6, steep = marble.w * uBands;
  if (uText > 0.) {
    vec2 at = px + marble.yz;
    // Two words at once, the old and the new: blending their distances melts one shape into the other.
    vec2 words = texture(uSdf, at / uSize).rg;
    float d = mix(words.r, words.g, uMix);
    // Close to the letters: clean outlines. Further out they sag, pinch and join the marble.
    d += (f * 30. + 9. * sin(at.x * .031 + f * 4. + uTime * .5)) * smoothstep(10., 64., d);
    float far = smoothstep(18., 116., d);
    x = mix(d / 48., x - 1., far);
    steep = mix(1. / (48. * uUnit), steep, far);
  }
  vec3 bands = paint(x, steep / uDpr);
  color = vec4(uFloor > 0. ? danceFloor(bands, px + marble.yz * .5) : bands, 1.);
}
