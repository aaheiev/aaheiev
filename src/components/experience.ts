import { Lexer } from 'marked';
import { parse } from 'yaml';
import source from '../../content/experience.yaml?raw';

interface Project {
  company: string;
  title: string;
  period: string;
  location: string;
  description: string;
  key_technologies: string[];
}

const { projects }: { projects: Record<string, Project>[] } = parse(source);
const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export const experience = projects.map((record) => {
  const [project] = Object.values(record);
  // Render only HTTP(S) links and escaped text, never raw company HTML.
  const company = Lexer.lexInline(project.company).map(token => {
    if (token.type === 'link') {
      const href = /^https?:\/\//i.test(token.href) && URL.canParse(token.href)
        ? token.href : undefined;
      return { text: token.text, href };
    }
    return { text: token.raw, href: undefined };
  });
  const [startDate, endDate] = project.period.split(' - ');
  const technologies = [...new Set(project.key_technologies)];
  return {
    company,
    companyName: company.map(part => part.text).join(''),
    title: project.title,
    startDate,
    endDate: endDate === 'now' ? null : endDate,
    period: [startDate, endDate].map((date) =>
      date === 'now' ? 'Present' : monthYear.format(new Date(date))
    ).join(' – '),
    place: project.location,
    description: project.description,
    technologies,
  };
});
