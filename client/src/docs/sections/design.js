export const design = {
  id: 'design',
  title: 'Design',
  description: 'The detailed internal design documentation.',
  pages: [
    {
      slug: 'design-overview',
      file: 'design/overview.md',
      title: 'Design overview',
      description: 'Architecture, request flows, and the API surface.',
    },
    {
      slug: 'design-client',
      file: 'design/client.md',
      title: 'Client design',
      description: 'Next.js structure, hooks, and styles.',
    },
    {
      slug: 'design-server',
      file: 'design/server.md',
      title: 'Server design',
      description: 'Express routes, services, and validation.',
    },
    {
      slug: 'design-conventions',
      file: 'design/conventions.md',
      title: 'Conventions',
      description: 'File layout, naming, and tests.',
    },
    {
      slug: 'design-decisions',
      file: 'design/decisions.md',
      title: 'Decisions',
      description: 'Recorded design decisions.',
    },
  ],
};
