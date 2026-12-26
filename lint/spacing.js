/** The blank lines and line breaks that oxfmt leaves to the author. All of it is fixable: `bun run lint:fix`. */

/** What the properties of a style are about, in the order they are written. Nested blocks (states, selectors) go last. */
const SUBJECTS = [
  /** Variables. */
  /^--/,
  /** Position. */
  /^(content|position|zIndex|inset|top|right|bottom|left)/,
  /** Layout. */
  /^(display|visibility|flex|grid|order|align|justify|place|gap|rowGap|columnGap|container)/,
  /** Sizing. */
  /^(width|height|min|max|aspectRatio|boxSizing|object|overflow(?!Wrap))/,
  /** Spacing. */
  /^(margin|padding)/,
  /** Scrolling. */
  /^scroll/,
  /** Colors. */
  /^(color|background|fill|stroke|flood|opacity|filter|mixBlend|vectorEffect|paintOrder|WebkitText)/,
  /** Edges. */
  /^(border|outline|boxShadow|clipPath|mask)/,
  /** Typography. */
  /^(src|font|line|text|whiteSpace|overflowWrap|writingMode|WebkitFont)/,
  /** Motion. */
  /^(transform|transition|animation|willChange)/,
  /** Interaction. */
  /^(cursor|pointerEvents|userSelect|touchAction|-webkit-user)/,
];

const BLOCKS = SUBJECTS.length;

const isTall = ({ loc }) => loc.start.line !== loc.end.line;
const isSpread = ({ type }) => type === 'SpreadElement';

/** Every node next to the one after it. */
const pairs = nodes => nodes.slice(1).map((after, index) => [nodes[index], after]);

const nameOf = ({ key }) => String(key.name ?? key.value);

/** Whether an object is what one property is on different screens or in different states, such as `{ base, _small }`. */
const isValue = ({ properties }) => properties.every(entry => !isSpread(entry) && /^(base$|_)/.test(nameOf(entry)));

/** The number of a property's subject. Whatever is spread in comes before all of them. */
const subjectOf = property => {
  if (isSpread(property)) return -1;

  if (property.value.type === 'ObjectExpression' && !isValue(property.value)) return BLOCKS;

  const subject = SUBJECTS.findIndex(pattern => pattern.test(nameOf(property)));

  return subject === -1 ? BLOCKS : subject;
};

/** Reports two neighbours that need a blank line between them and have none. */
const separate = (context, [before, after]) => {
  const { text } = context.sourceCode;

  if (/\n\s*\n/.test(text.slice(before.range[1], after.range[0]))) return;

  const lineEnd = text.indexOf('\n', before.range[1]);

  context.report({
    node: after,
    messageId: 'clamped',
    fix: fixer => fixer.insertTextAfterRange([before.range[0], lineEnd], '\n'),
  });
};

/** A comment on a line of its own starts a new paragraph. */
const hasComment = (context, [before, after]) =>
  /\n\s*\/[/*]/.test(context.sourceCode.text.slice(before.range[1], after.range[0]));

/** What a statement is, with or without an `export` in front of it. */
const kindOf = node => (node.declaration ?? node).type;

/** One-liners of a kind may stay together: a run of `const`s, a run of calls. An `if` or a loop always gets some air. */
const mayTouch = ([before, after]) =>
  kindOf(before) === kindOf(after) && !/^(If|For|While|Do)/.test(kindOf(before)) && !isTall(before) && !isTall(after);

const isImports = pair => pair.every(node => kindOf(node) === 'ImportDeclaration');

const checkStatements = (context, { body }) =>
  pairs(body)
    .filter(pair => !isImports(pair) && (hasComment(context, pair) || !mayTouch(pair)))
    .forEach(pair => separate(context, pair));

/** Puts the properties after the last spread in the order of their subjects. Comments move along with them. */
const sortSubjects = (context, node) => {
  const { text } = context.sourceCode;
  const own = node.properties.slice(node.properties.findLastIndex(isSpread) + 1);

  if (pairs(own).every(([before, after]) => subjectOf(before) <= subjectOf(after))) return false;

  const start = own[0].range[0];

  const chunks = own.map((property, index) => ({
    subject: subjectOf(property),
    source: text.slice(index ? own[index - 1].range[1] + 1 : start, property.range[1]).trim(),
  }));

  const sorted = chunks.toSorted((first, second) => first.subject - second.subject);

  const spaced = sorted.map(({ subject, source }, index) =>
    index && (subject === BLOCKS || subject !== sorted[index - 1].subject) ? `\n${source}` : source
  );

  context.report({
    node,
    messageId: 'mixed',
    fix: fixer => fixer.replaceTextRange([start, own.at(-1).range[1]], spaced.join(',\n')),
  });

  return true;
};

const checkStyle = (context, node) => {
  const { parent, properties } = node;
  const isNested = parent.type === 'Property';

  if (!isTall(node) && properties.length > (isNested ? 0 : 1)) {
    context.report({ node, messageId: 'inlined', fix: fixer => fixer.insertTextBefore(properties[0], '\n') });

    return;
  }

  // One property on different screens. There is nothing to split.
  if (isNested && subjectOf(parent) !== BLOCKS) return;

  if (sortSubjects(context, node)) return;

  pairs(properties)
    .filter(
      ([before, after]) => subjectOf(before) !== subjectOf(after) || (subjectOf(after) === BLOCKS && isTall(after))
    )
    .forEach(pair => separate(context, pair));
};

export default {
  meta: { name: 'spacing' },
  rules: {
    statements: {
      meta: { type: 'layout', fixable: 'whitespace', messages: { clamped: 'Leave a blank line before this.' } },
      create: context => ({
        Program: node => checkStatements(context, node),
        BlockStatement: node => checkStatements(context, node),
      }),
    },
    styles: {
      meta: {
        type: 'layout',
        fixable: 'code',
        messages: {
          clamped: 'Leave a blank line between subjects, and between nested blocks.',
          inlined: 'Give every property of a style a line of its own.',
          mixed: 'Keep the properties of a subject together, in the order of `SUBJECTS` in lint/spacing.js.',
        },
      },
      create: context => ({ ObjectExpression: node => checkStyle(context, node) }),
    },
  },
};
