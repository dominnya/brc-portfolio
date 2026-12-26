// Bicubic read of a coarse grid, so its cells never show as kinks in the lines.
vec4 smoothRead(sampler2D tex, vec2 uv, vec2 grid) {
  vec2 st = uv * grid - .5;
  vec2 cell = floor(st);
  vec2 f = st - cell;

  // The weights of the four cells on each axis, and of the two pairs they are read in.
  vec2 w0 = (1. - f) * (1. - f) * (1. - f) / 6.;
  vec2 w1 = (4. - 6. * f * f + 3. * f * f * f) / 6.;
  vec2 w3 = f * f * f / 6.;
  vec2 w2 = 1. - w0 - w1 - w3;
  vec2 g0 = w0 + w1;
  vec2 g1 = w2 + w3;

  vec2 low = (cell - .5 + w1 / g0) / grid;
  vec2 high = (cell + 1.5 + w3 / g1) / grid;

  return g0.y * (g0.x * texture(tex, low) + g1.x * texture(tex, vec2(high.x, low.y)))
       + g1.y * (g0.x * texture(tex, vec2(low.x, high.y)) + g1.x * texture(tex, high));
}
