import { VERTEX_SHADER } from '~/liquid/shaders';
import { range } from '~/utils/math';
import { patch } from '~/utils/patch';

import type { Program, Target } from '~/liquid/types';

type UniformValue = number | readonly [number, number] | Float32Array;

export interface Pass {
  readonly program: Program;
  readonly target: Target | null;
  readonly textures: Readonly<Record<string, WebGLTexture>>;
  readonly uniforms: Readonly<Record<string, UniformValue>>;
}

/** Starts compiling a program. `locate` is what waits for it. */
export function compile(gl: WebGL2RenderingContext, fragment: string): WebGLProgram {
  const program = gl.createProgram();

  const stages = [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const;

  stages.forEach(([type, source]) => {
    const shader = gl.createShader(type)!;

    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });

  gl.linkProgram(program);

  return program;
}

/** Looks up every uniform a compiled program uses. */
export function locate(gl: WebGL2RenderingContext, handle: WebGLProgram): Program {
  if (!gl.getProgramParameter(handle, gl.LINK_STATUS)) {
    throw new Error(
      gl
        .getAttachedShaders(handle)
        ?.map(shader => gl.getShaderInfoLog(shader))
        .join('\n') ?? 'context lost'
    );
  }

  const count: number = gl.getProgramParameter(handle, gl.ACTIVE_UNIFORMS);
  const names = range(count).map(index => gl.getActiveUniform(handle, index)!.name);

  return {
    handle,
    uniforms: new Map(names.map(name => [name.replace('[0]', ''), gl.getUniformLocation(handle, name)!])),
  };
}

/** A smooth texture that stops at its edges. */
export function createTexture(gl: WebGL2RenderingContext): WebGLTexture {
  const texture = gl.createTexture();

  gl.bindTexture(gl.TEXTURE_2D, texture);
  [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(name => gl.texParameteri(gl.TEXTURE_2D, name, gl.LINEAR));
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(name => gl.texParameteri(gl.TEXTURE_2D, name, gl.CLAMP_TO_EDGE));

  return texture;
}

export function createTarget(gl: WebGL2RenderingContext): Target {
  return { texture: createTexture(gl), buffer: gl.createFramebuffer(), width: 0, height: 0 };
}

/** Gives a target a new size, if it changed. */
export function resizeTarget(
  gl: WebGL2RenderingContext,
  target: Target,
  [width, height]: readonly [number, number],
  full: boolean
): void {
  if (target.width === width && target.height === height) return;

  gl.bindTexture(gl.TEXTURE_2D, target.texture);

  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    full ? gl.RGBA32F : gl.RGBA16F,
    width,
    height,
    0,
    gl.RGBA,
    full ? gl.FLOAT : gl.HALF_FLOAT,
    null
  );

  gl.bindFramebuffer(gl.FRAMEBUFFER, target.buffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target.texture, 0);

  patch(target, { width, height });
}

const setUniform = (gl: WebGL2RenderingContext, location: WebGLUniformLocation | null, value: UniformValue): void => {
  if (typeof value === 'number') return gl.uniform1f(location, value);

  return value instanceof Float32Array ? gl.uniform3fv(location, value) : gl.uniform2fv(location, value);
};

/** Runs one program over a whole target, or over the canvas when there is none. */
export function runPass(gl: WebGL2RenderingContext, { program, target, textures, uniforms }: Pass): void {
  const { width, height } = target ?? gl.canvas;

  gl.useProgram(program.handle);

  gl.bindFramebuffer(gl.FRAMEBUFFER, target?.buffer ?? null);
  gl.viewport(0, 0, width, height);

  Object.entries(textures).forEach(([name, texture], unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(program.uniforms.get(name) ?? null, unit);
  });

  Object.entries(uniforms).forEach(([name, value]) => setUniform(gl, program.uniforms.get(name) ?? null, value));

  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
