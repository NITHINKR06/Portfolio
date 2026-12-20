import { ProjectsArchive } from '../components/ProjectsArchive';
import { ARCHIVE_PROJECTS, AREAS } from '../components/ProjectsArchive/projects';
import type { Project } from '../data';

interface MobileProjectsProps {
  onProjectClick: (project: Project) => void;
}

export function MobileProjects({ onProjectClick }: MobileProjectsProps) {
  return (
    <section
      id="projects"
      className="relative w-full bg-[#ECE8DF] text-[#141414]"
    >
      <ProjectsArchive
        embedded
        projects={ARCHIVE_PROJECTS}
        areas={AREAS}
        onOpen={(item) => onProjectClick(item.project)}
      />
    </section>
  );
}
