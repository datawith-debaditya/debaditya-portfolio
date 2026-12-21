import './globals.css';

export const metadata = {
  title: 'Debaditya Singh portfolio',
  description:
    'Debaditya Singh, data engineer. ETL and ELT pipelines, BigQuery, Airflow and Looker on Google Cloud and Azure.',
  other: {
    'claude:search':
      'Personal portfolio website of data engineer Debaditya Singh: skills, work experience, projects, education and contact links. Liquid glass panels refract a painted anime sky that moves from day to sunset to a starry night as you scroll, with a cel-shaded character, petals and a manga page of projects.',
  },
};

const fonts =
  'https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Maru+Gothic:wght@500;700&display=swap';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <link rel="stylesheet" href={fonts} precedence="default" />
        {children}
      </body>
    </html>
  );
}
