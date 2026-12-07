/**
 * Centralized project showcase configuration.
 * Repository and live demo URLs are configurable placeholders (null until real URLs are provided).
 */
export const projects = [
  {
    id: 'situah-kota-dumai',
    number: '01',
    title: 'Situah Kota Dumai',
    category: 'Regional Data Management & Analytics Platform',
    thumbnail: './images/project-situah.svg',
    thumbnailAlt: 'Situah Kota Dumai clustering and regional analytics diagram',
    shortDescription:
      'A regional data management and analytics platform developed to support data processing, visualization, statistical analysis, and data-driven policy recommendations for Dumai City.',
    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'React',
      'PostgreSQL',
      'Supabase',
      'Pandas',
      'Scikit-learn',
    ],
    highlights: [
      'Backend engineering & RESTful API orchestration with Django and Django REST Framework',
      'Automated ingestion, validation, and normalization of multi-sheet Excel and CSV datasets',
      'Statistical analysis pipeline featuring K-Means clustering and outlier detection via Pandas and Scikit-learn',
      'Sector-based policy recommendation outputs backed by PostgreSQL and Supabase',
    ],
    features: [
      'Regional data management',
      'Excel and CSV data processing',
      'Data validation',
      'Database integration',
      'Statistical analysis',
      'K-Means clustering',
      'Outlier detection',
      'Data visualization',
      'Sector-based policy recommendations',
    ],
    metrics: null,
    // Add actual repository or live demo URLs below when ready
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'portal-pemdi-dumai',
    number: '02',
    title: 'Portal Pemdi Dumai',
    category: 'Government Digital Transformation Portal',
    thumbnail: './images/project-pemdi.svg',
    thumbnailAlt: 'Portal Pemdi Dumai evaluation and evidence management interface diagram',
    shortDescription:
      'A web-based government evaluation portal designed to support digital transformation assessment and evidence management.',
    technologies: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
    highlights: [
      'Structured evaluation workflow interface tailored for government digital maturity assessment',
      'Dedicated evidence management and document upload interface for audit readiness',
      'Clear dashboard visualization built with React, Vite, and Tailwind CSS',
    ],
    features: [
      'Evaluation interface',
      'Evidence management',
      'Document upload interface',
      'Dashboard visualization',
      'Responsive design',
    ],
    metrics: null,
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'reviewguard',
    number: '03',
    title: 'ReviewGuard',
    category: 'Natural Language Processing & Machine Learning',
    thumbnail: './images/project-reviewguard.svg',
    thumbnailAlt: 'ReviewGuard TF-IDF vector space and Logistic Regression classification diagram',
    shortDescription:
      'A fake review classification application that uses Natural Language Processing to distinguish genuine reviews from potentially fake reviews.',
    technologies: ['Python', 'Flask', 'Scikit-learn', 'TF-IDF', 'Logistic Regression'],
    highlights: [
      'End-to-end NLP text preprocessing and TF-IDF feature vectorization pipeline',
      'Supervised classification trained with Logistic Regression in Scikit-learn',
      'Flask prediction API serving real-time classification to an interactive interface',
    ],
    features: [
      'Text preprocessing',
      'TF-IDF vectorization',
      'Logistic Regression classification',
      'Flask prediction API',
      'Interactive prediction interface',
    ],
    metrics: [
      { label: 'Model Accuracy', value: '~88.41%' },
      { label: 'F1-Score', value: '~88.38%' },
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'historical-3d-animation',
    number: '04',
    title: 'Historical 3D Animation',
    category: 'Academic 3D Animation Project',
    thumbnail: './images/project-3d-animation.svg',
    thumbnailAlt: 'Historical 3D Animation architectural wireframe and camera orbit diagram',
    shortDescription:
      'An academic 3D animation project exploring the diplomatic relationship between the Siak Sri Indrapura Sultanate and the Dutch Kingdom during the reign of Sultan Syarif Kasim II.',
    technologies: ['Blender', '3D Modeling', '3D Animation'],
    highlights: [
      'Historical narrative reconstruction centered on Sultan Syarif Kasim II and diplomatic history',
      'Custom 3D environment design, architectural assets, character and object modeling in Blender',
      'Full 3D animation production pipeline from staging to keyframe motion',
    ],
    features: [
      'Historical storytelling',
      '3D environment design',
      'Character and object modeling',
      'Animation production',
    ],
    metrics: null,
    githubUrl: null,
    liveUrl: null,
  },
];
