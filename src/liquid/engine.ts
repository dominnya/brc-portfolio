import { compile, createTarget, createTexture, locate } from '~/liquid/gl';
import { PASS_SHADERS } from '~/liquid/shaders';
import { pause } from '~/utils/time';

import type { PassName } from '~/liquid/shaders';
import type { Engine } from '~/liquid/types';

const CONTEXT = {
  antialias: false,
  alpha: false,
  depth: false,
  stencil: false,
  powerPreference: 'high-performance',
} as const;

const SOFTWARE_RENDERER = /swiftshader|basic render|llvmpipe|software/i;
const PASSES = Object.keys(PASS_SHADERS) as readonly PassName[];

/** A context on the GPU if there is one, on the CPU if not. */
function openContext(canvas: HTMLCanvasElement): Pick<Engine, 'gl' | 'software'> {
  const fast = canvas.getContext('webgl2', { ...CONTEXT, failIfMajorPerformanceCaveat: true });
  const gl = (fast ?? canvas.getContext('webgl2', CONTEXT)) as WebGL2RenderingContext | null;

  if (!gl) throw new Error('no WebGL2');

  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) {
    throw new Error('no float targets');
  }

  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer: string = gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER);

  return { gl, software: !fast || SOFTWARE_RENDERER.test(renderer) };
}

/** Waits for shaders without asking how it went until they are done: asking early blocks the page. */
async function compiled(gl: WebGL2RenderingContext, handles: readonly WebGLProgram[], wait = 0): Promise<void> {
  await pause(wait);

  if (gl.isContextLost()) throw new Error('context lost');

  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const pending = parallel && handles.some(handle => !gl.getProgramParameter(handle, parallel.COMPLETION_STATUS_KHR));

  if (pending) await compiled(gl, handles, 15);
}

/** A canvas with all four passes compiled. Rejects when there is no usable WebGL2. */
export async function createEngine(): Promise<Engine> {
  const canvas = document.createElement('canvas');

  canvas.setAttribute('aria-hidden', 'true');

  const { gl, software } = openContext(canvas);
  const handles = PASSES.map(name => compile(gl, PASS_SHADERS[name]));

  await compiled(gl, handles);

  return {
    canvas,
    gl,
    software,
    // With half floats, big flat shapes get ragged edges. Without a GPU full floats are faster too.
    full: Boolean(gl.getExtension('EXT_color_buffer_float') && gl.getExtension('OES_texture_float_linear')),
    programs: Object.fromEntries(
      PASSES.map((name, index) => [name, locate(gl, handles[index]!)])
    ) as Engine['programs'],
    sides: [createTarget(gl), createTarget(gl)],
    grid: createTarget(gl),
    fine: createTarget(gl),
    words: createTexture(gl),
    dpr: 1,
    view: null,
    lost: false,
  };
}
