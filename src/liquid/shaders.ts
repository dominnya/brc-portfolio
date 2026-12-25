import { SQUEEZE } from '~/liquid/constants';
import fine from '~/liquid/shaders/fine.glsl?raw';
import flow from '~/liquid/shaders/flow.glsl?raw';
import marble from '~/liquid/shaders/marble.glsl?raw';
import paint from '~/liquid/shaders/paint.glsl?raw';
import smoothRead from '~/liquid/shaders/smooth-read.glsl?raw';
import vertex from '~/liquid/shaders/vertex.glsl?raw';

const HEADER = `#version 300 es
precision highp float;
#define SQUEEZE ${SQUEEZE.toFixed(2)}`;

const shader = (...parts: readonly string[]): string => [HEADER, ...parts].join('\n');

export const VERTEX_SHADER = shader(vertex);

/** The four passes, in the order they run. */
export const PASS_SHADERS = {
  flow: shader(flow),
  marble: shader(smoothRead, marble),
  fine: shader(smoothRead, fine),
  paint: shader(paint),
};

export type PassName = keyof typeof PASS_SHADERS;
