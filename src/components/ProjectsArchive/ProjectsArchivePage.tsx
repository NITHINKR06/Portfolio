import { lazy, Suspense, useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { portfolioData, type Project } from '../../data';
import ProjectsArchive from './ProjectsArchive';
import { ARCHIVE_PROJECTS, AREAS, type ArchiveProject } from './projects';

const ProjectDetailModal = lazy(() =>
  import('../ProjectDetailModal').then((m) => ({ default: m.ProjectDetailModal })),
);

export function ProjectsArchivePage() {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleOpen = useCallback((item: ArchiveProject) => {
    setSelectedProject(item.project);
  }, []);

  const handleGoBack = useCallback(() => {
    navigate('/#projects');
  }, [navigate]);

  return (
    <>
      <ProjectsArchive
        projects={ARCHIVE_PROJECTS}
        areas={AREAS}
        backHref="/#projects"
        backLabel="Go back"
        onBack={handleGoBack}
        onOpen={handleOpen}
      />
      <Suspense fallback={null}>
        <ProjectDetailModal
          project={selectedProject}
          projects={portfolioData.projects}
          onSelectProject={setSelectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </Suspense>
    </>
  );
}
