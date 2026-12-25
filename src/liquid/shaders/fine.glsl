// The coarse grid, smoothed onto a grid fine enough to be read with one plain lookup per pixel.
uniform vec2 uFine, uGrid;
uniform sampler2D uMarble;
out vec4 color;

void main() {
  color = smoothRead(uMarble, gl_FragCoord.xy / uFine, uGrid);
}
