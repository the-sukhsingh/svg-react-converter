import * as cheerio from 'cheerio';

const ATTRIBUTE_MAPPING: { [key: string]: string } = {
  class: 'className',
  'stroke-width': 'strokeWidth',
  'fill-rule': 'fillRule',
  'clip-path': 'clipPath',
  'stop-color': 'stopColor',
};

const ATTRIBUTES_TO_REMOVE = [
  'xmlns',
  'xmlns:xlink',
  'version',
];

function toCamelCase(s: string): string {
  return s.replace(/([-_][a-z])/ig, ($1) => {
    return $1.toUpperCase()
      .replace('-', '')
      .replace('_', '');
  });
}

export function transform(svg: string): string {
  const $ = cheerio.load(svg, { xmlMode: true });

  $('*').each((i, el) => {
    const element = $(el);
    // 1. Remove comments
    if (el.type === 'comment') {
        element.remove();
        return;
    }

    // 2. Transform attributes
    if ('attribs' in el) {
      for (const name in el.attribs) {
        const newName = ATTRIBUTE_MAPPING[name] || toCamelCase(name);
        if (newName !== name) {
          element.attr(newName, element.attr(name) as string);
          element.removeAttr(name);
        }
      }
    }

    // 3. Remove unwanted attributes
    ATTRIBUTES_TO_REMOVE.forEach(attr => element.removeAttr(attr));
  });

  // In xmlMode there is no <body>, so serialize the parsed root content.
  return $.root().html() || '';
}
