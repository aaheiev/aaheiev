export interface EducationEntry {
  period: string;
  school: string;
  url?: string;
  code?: string;
  field: string;
}

export const education: EducationEntry[] = [
  {
    period: '1998 - 2003',
    school: 'Odesa Polytechnic National University',
    url: 'https://op.edu.ua/en',
    code: 'AM981',
    field: 'Computer and Network Systems',
  },
];
