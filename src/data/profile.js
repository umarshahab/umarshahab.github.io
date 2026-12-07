/**
 * Centralized profile & contact configuration for Umar Shahab.
 * Update contact links or CV path here without touching UI components.
 */
export const profile = {
  logoText: 'US.',
  name: 'Umar Shahab',
  // Place your portrait image in public/images/umar-photo.jpg or set a custom URL/path here.
  photoUrl: './images/umar-photo.jpg',
  photoAlt: 'Portrait of Umar Shahab — Informatics Engineering Student & Software Developer',
  headline: 'Building Digital Solutions Through Code, Data & Intelligence.',
  supportingDescription:
    'Informatics Engineering student exploring the intersection of software engineering, data, and intelligent technologies.',
  currentFocus: 'Backend Engineering, Full-Stack Web, AI/ML & 3D Multimedia',
  about: {
    heading: 'Beyond The Code.',
    paragraphs: [
      'I am an Informatics Engineering student at Politeknik Caltex Riau with a strong interest in software development, backend engineering, and intelligent technologies.',
      'Throughout my academic journey, I have explored different areas of technology, including web application development, REST API engineering, database management, data analytics, machine learning, and natural language processing.',
      'I enjoy transforming complex problems into practical digital solutions through structured development, experimentation, and continuous learning.',
      'My goal is to keep growing as a software developer while building applications that deliver meaningful value.',
    ],
    facts: [
      { label: 'Name', value: 'Umar Shahab' },
      { label: 'Education', value: 'Politeknik Caltex Riau' },
      { label: 'Major', value: 'Informatics Engineering' },
      { label: 'Location', value: 'Indonesia' },
      { label: 'Main Interests', value: 'Backend Development, Web Development, AI & Data Science' },
    ],
  },
  contact: {
    heading: "Let's Build Something Meaningful.",
    description:
      'Interested in collaborating, discussing technology, or building something together? Feel free to reach out.',
    githubUsername: 'umarshahab',
    githubDisplay: 'github.com/umarshahab',
    githubUrl: 'https://github.com/umarshahab',
    // Set to your actual email address, e.g. 'your.email@example.com'
    email: null,
    // Set to your actual LinkedIn profile URL, e.g. 'https://linkedin.com/in/your-handle'
    linkedinUrl: null,
    // Configurable CV file path served from public/resume/
    cvUrl: './resume/Umar-Shahab-CV.pdf',
    cvFilename: 'Umar-Shahab-CV.pdf',
  },
  footerText: 'Designed & Developed by Umar Shahab.',
};

export const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];
