import React, { useCallback, useEffect, useState } from 'react';
import {
  EditorialReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import ProjectCard from '../components/ProjectCard';
import ProjectDetailModal from '../components/ProjectDetailModal';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/projects';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const id = hash.replace('#project/', '');
        const match = projects.find((item) => item.id === id);
        if (match) {
          setSelectedProject(match);
        }
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleOpenDetail = useCallback((project) => {
    setSelectedProject(project);
    window.history.replaceState(null, '', `#project/${project.id}`);
  }, []);

  const handleCloseDetail = useCallback(() => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', '#projects');
    }
  }, []);

  return (
    <section
      id="projects"
      className="py-24 md:py-32 bg-[#18191E] border-b border-white/10"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-8 lg:px-12">
        <EditorialReveal>
          <SectionHeading
            index="03"
            eyebrow="Portfolio Archive"
            title="Selected Works."
            subtitle="A collection of projects, experiments, and solutions I have developed."
          />
        </EditorialReveal>

        <StaggerContainer
          stagger={0.1}
          className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <StaggerItem key={project.id} className="flex">
              <div className="w-full flex">
                <ProjectCard project={project} onOpenDetail={handleOpenDetail} />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <ProjectDetailModal project={selectedProject} onClose={handleCloseDetail} />
    </section>
  );
}
