// The fluid field. xy: displacement in CSS px. zw: velocity in CSS px per second.
uniform sampler2D uPrev;
uniform vec2 uGrid, uSize, uFrom, uTo, uVel;
uniform float uDt, uGrip;
out vec4 color;

// What a neighbour takes back when it has been pushed too far from here.
vec2 excess(vec2 push, float room) {
  return push * max(0., 1. - room / max(length(push), 1e-4));
}

void main() {
  vec2 px = gl_FragCoord.xy / uGrid * uSize;
  vec2 cell = uSize / uGrid;

  // Paint carries itself along.
  vec2 back = px - texture(uPrev, px / uSize).zw * uDt;

  vec4 here = texture(uPrev, back / uSize);
  vec4 east = texture(uPrev, (back + vec2(cell.x, 0.)) / uSize);
  vec4 west = texture(uPrev, (back - vec2(cell.x, 0.)) / uSize);
  vec4 north = texture(uPrev, (back + vec2(0., cell.y)) / uSize);
  vec4 south = texture(uPrev, (back - vec2(0., cell.y)) / uSize);
  vec4 around = .25 * (east + west + north + south);

  vec2 room = cell * SQUEEZE;

  here.xy += .25 * (excess(east.xy - here.xy, room.x) + excess(west.xy - here.xy, room.x)
                  + excess(north.xy - here.xy, room.y) + excess(south.xy - here.xy, room.y));

  // Thick paint: neighbours pull on each other.
  here = mix(here, around, 1. - exp(-uDt * vec4(13., 13., 30., 30.)));

  // The pointer's stroke since the last step.
  vec2 stroke = uTo - uFrom;
  vec2 reach = px - uFrom;
  float d = length(reach - stroke * clamp(dot(reach, stroke) / max(dot(stroke, stroke), 1e-4), 0., 1.));
  float hold = exp(-d * d / 19000.) * uGrip * (1. - exp(-uDt * 22.));

  here.zw = mix(here.zw, uVel, hold);
  here.zw *= exp(-uDt * 2.6);

  here.xy += here.zw * uDt;
  here.xy *= exp(-uDt * .8);

  color = here;
}
