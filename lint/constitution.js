/** The rules of the default constitution that oxlint has no rule for. */
const EM_DASH = String.fromCodePoint(0x2014);

/** A rule that reports every node one of the visitors matches. */
const rule = (message, visitors) => ({
  meta: { type: 'problem', messages: { broken: message } },
  create: context =>
    Object.fromEntries(
      Object.entries(visitors).map(([type, matches]) => [
        type,
        node => matches(node) && context.report({ node, messageId: 'broken' }),
      ])
    ),
});

const always = () => true;

export default {
  meta: { name: 'constitution' },
  rules: {
    'no-let': rule('Use `const`. State lives in signals, or in an object changed with `patch()`.', {
      VariableDeclaration: node => node.kind !== 'const',
    }),
    'no-loops': rule('Use `.map()`, `.filter()`, `.reduce()` or another array method.', {
      ForStatement: always,
      ForInStatement: always,
      ForOfStatement: always,
      WhileStatement: always,
      DoWhileStatement: always,
    }),
    'no-classes': rule('Use functions and plain objects.', { ClassDeclaration: always, ClassExpression: always }),
    'no-push': rule('Build arrays with `.map()`, `.filter()` or spread.', {
      CallExpression: ({ callee }) => callee.type === 'MemberExpression' && callee.property.name === 'push',
    }),
    'no-member-assignment': rule('Build the whole object at once, or change owned state with `patch()`.', {
      AssignmentExpression: ({ left }) => left.type === 'MemberExpression',
      UpdateExpression: always,
    }),
    'no-export-lists': rule('Export where you declare.', {
      ExportNamedDeclaration: node => !node.declaration && !node.source,
    }),
    'no-em-dash': rule('Use a plain hyphen.', {
      Literal: ({ value }) => typeof value === 'string' && value.includes(EM_DASH),
      TemplateElement: ({ value }) => value.raw.includes(EM_DASH),
      JSXText: ({ value }) => value.includes(EM_DASH),
    }),
  },
};
