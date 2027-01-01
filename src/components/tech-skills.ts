import { Lexer } from 'marked';
import source from '../../content/TECH_SKILLS.md?raw';

// The source contains both plain stars and emoji with variation selectors.
const tokens = Lexer.lex(source.replaceAll('\uFE0F', ''));
const legend = tokens.find(token => token.type === 'list');
const table = tokens.find(token => token.type === 'table');
if (!legend || !table || table.header.slice(0, 3).map(cell => cell.text).join('|') !== 'Category|Skill|Experience') {
  throw new Error('Expected the legend and skills table in TECH_SKILLS.md');
}

const years = new Map(legend.items.map(item => {
  const match = item.text.match(/^(⭐+)\s*-\s*(.+?)\s+years? of experience$/);
  if (!match) throw new Error(`Invalid experience legend: ${item.text}`);
  return [match[1], match[2].replace(/\s*-\s*/, '–') + ' years'] as const;
}));

export const techSkills = table.rows.map(row => {
  const [category, skill, stars] = row.slice(0, 3).map(cell => cell.text.trim());
  const experience = stars ? years.get(stars) : 'Not specified';
  if (!experience || (!category && !skill)) {
    throw new Error(`Invalid skills row: ${category} / ${skill}`);
  }
  return { category, skill, stars, experience };
});
