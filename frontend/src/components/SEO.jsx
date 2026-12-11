import { useEffect } from 'react';

const DEFAULT_TITLE = 'Brandesk Website Redesign Concept | Portfolio Project';
const DEFAULT_DESCRIPTION =
  'An independent website redesign concept exploring modern UI/UX, responsive web design, and digital experiences.';

export default function SEO({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Brandesk Website Redesign Concept`
      : DEFAULT_TITLE;
    document.title = fullTitle;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description || DEFAULT_DESCRIPTION;
  }, [title, description]);

  return null;
}
