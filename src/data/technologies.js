import {
  siBlender,
  siCss3,
  siDjango,
  siFlask,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siKotlin,
  siLaravel,
  siPhp,
  siPostgresql,
  siPostman,
  siPython,
  siPytorch,
  siReact,
  siScikitlearn,
  siSupabase,
  siTailwindcss,
  siTensorflow,
  siVite,
} from 'simple-icons';

/**
 * Custom 24x24 SVG paths for technologies not distributed as standard icons in simple-icons v13.
 */
const customIcons = {
  java: {
    hex: 'EA2D2E',
    path: 'M8.85 18.08s-.89.52.63.7c1.84.21 2.78.18 4.81-.2 0 0 .53.33 1.28.62-4.55 1.95-10.3-.11-6.72-1.12zm-.56-2.55s-1 .74.53.9c1.97.2 3.52.22 6.21-.3 0 0 .37.38.95.59-5.5 1.61-11.63.13-7.69-1.19zm4.27-4.59c1.12 1.29-.3 2.45-.3 2.45s2.84-1.47 1.54-3.3c-1.22-1.71-2.16-2.56 2.91-5.49 0 0-7.95 1.99-4.15 6.34zm6.49 9.09s.67.55-.74.98c-2.67.81-11.12 1.05-13.47.03-.84-.37.74-.88 1.24-.98.52-.11.82-.09.82-.09-.94-.67-6.11 1.31-2.62 1.88 9.5 1.54 17.32-.69 14.77-1.82zM9.28 12.9s-4.24 1.01-1.5 1.37c1.16.16 3.46.12 5.6-.06 1.75-.15 3.51-.47 3.51-.47s-.62.27-1.07.57c-4.3 1.13-12.61.61-10.22-.55 2.02-.98 3.68-.86 3.68-.86zm7.59 4.24c4.37-2.27 2.35-4.46.94-4.16-.35.07-.5.14-.5.14s.13-.2.38-.29c2.8-1 4.96 2.93-.9 4.49 0 0 .07-.06.08-.18zM13.52 1s2.42 2.42-2.3 6.14c-3.78 2.99-.86 4.69 0 6.64-2.21-1.99-3.83-3.74-2.74-5.38 1.6-2.4 6.02-3.57 5.04-7.4zm-3.73 19.81c4.19.27 10.63-.15 10.78-2.13 0 0-.29.75-3.46 1.35-3.58.67-8 .6-10.61.16 0 0 .54.44 3.29.62z',
  },
  csharp: {
    hex: '68217A',
    path: 'M12 1.5L2.91 6.75v10.5L12 22.5l9.09-5.25V6.75L12 1.5zm-1.46 14.74c-2.37 0-4.17-1.76-4.17-4.24 0-2.48 1.8-4.24 4.17-4.24 1.46 0 2.66.66 3.41 1.78l-1.57.95c-.43-.63-1.04-1.01-1.84-1.01-1.36 0-2.29 1.01-2.29 2.52 0 1.51.93 2.52 2.29 2.52.8 0 1.44-.38 1.87-1.03l1.56.95c-.75 1.13-1.95 1.8-3.43 1.8zm7.28-3.27h-.89l-.22 1.07h-.92l.22-1.07h-.95l-.22 1.07h-.89v-.84h1.07l.22-1.08h-.98v-.84h1.16l.22-1.08h.92l-.22 1.08h.95l.22-1.08h.9v.84h-1.07l-.22 1.08h.97v.84h.87zm-1.15-.84l.22-1.08h-.95l-.22 1.08h.95z',
  },
  vscode: {
    hex: '007ACC',
    path: 'M17.58 2.13l-9.9 9.03-4.38-3.32-1.8.9v6.52l1.8.9 4.38-3.32 9.9 9.03 4.42-1.81V3.94l-4.42-1.81zm0 5.05v9.64l-6.12-4.82 6.12-4.82zM3.8 13.73v-3.46l2.32 1.73-2.32 1.73z',
  },
};

const fromSimpleIcon = (name, icon) => ({
  name,
  path: icon.path,
  accent: `#${icon.hex}`,
});

/**
 * Complete 24-item technology stack organized by category.
 * Maintained centrally so technologies can be added or reordered easily.
 */
export const technologyCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    code: '01',
    items: [
      fromSimpleIcon('Python', siPython),
      fromSimpleIcon('JavaScript', siJavascript),
      { name: 'Java', path: customIcons.java.path, accent: `#${customIcons.java.hex}` },
      fromSimpleIcon('Kotlin', siKotlin),
      fromSimpleIcon('PHP', siPhp),
      { name: 'C#', path: customIcons.csharp.path, accent: `#${customIcons.csharp.hex}` },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    code: '02',
    items: [
      fromSimpleIcon('HTML5', siHtml5),
      fromSimpleIcon('CSS3', siCss3),
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    code: '03',
    items: [
      fromSimpleIcon('Laravel', siLaravel),
      fromSimpleIcon('React', siReact),
      fromSimpleIcon('Vite', siVite),
      fromSimpleIcon('Tailwind CSS', siTailwindcss),
      fromSimpleIcon('Django', siDjango),
      fromSimpleIcon('Flask', siFlask),
    ],
  },
  {
    id: 'databases',
    title: 'Database & Backend Services',
    code: '04',
    items: [
      fromSimpleIcon('Supabase', siSupabase),
      fromSimpleIcon('PostgreSQL', siPostgresql),
    ],
  },
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    code: '05',
    items: [
      fromSimpleIcon('Scikit-learn', siScikitlearn),
      fromSimpleIcon('TensorFlow', siTensorflow),
      fromSimpleIcon('PyTorch', siPytorch),
    ],
  },
  {
    id: 'tools-multimedia',
    title: 'Development Tools & Multimedia',
    code: '06',
    items: [
      fromSimpleIcon('Blender', siBlender),
      { name: 'Visual Studio Code', path: customIcons.vscode.path, accent: `#${customIcons.vscode.hex}` },
      fromSimpleIcon('Git', siGit),
      fromSimpleIcon('GitHub', siGithub),
      fromSimpleIcon('Postman', siPostman),
    ],
  },
];
