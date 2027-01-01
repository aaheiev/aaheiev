import { parse } from 'yaml';
import source from '../../content/experience.yaml?raw';

interface Project {
  company: string;
  title: string;
  url?: string;
  urls?: string[];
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
  const [url, ...related] = project.urls ?? (project.url ? [project.url] : []);
  return {
    company: project.company,
    title: project.title,
    url,
    related,
    period: project.period.split(' - ').map((date) =>
      date === 'now' ? 'Present' : monthYear.format(new Date(date))
    ).join(' – '),
    place: project.location,
    description: project.description,
    tech: [...new Set(project.key_technologies)].join(', '),
  };
});

export type ExperienceEntry = (typeof experience)[number];
