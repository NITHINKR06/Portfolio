import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ProjectDetailModal } from '../ProjectDetailModal';
import { portfolioData } from '../../data';
import { buildProjectDossier } from '../project-modal';

describe('ProjectDetailModal', () => {
  it('renders nothing when project is null', () => {
    const { container } = render(
      <ProjectDetailModal project={null} onClose={vi.fn()} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('renders light editorial desktop and mobile views with sections and project navigation', () => {
    const onSelectProject = vi.fn();
    const onClose = vi.fn();
    const first = portfolioData.projects[0];
    const dossier = buildProjectDossier(first);

    render(
      <ProjectDetailModal
        project={first}
        projects={portfolioData.projects}
        onSelectProject={onSelectProject}
        onClose={onClose}
      />,
    );

    expect(screen.getAllByText(dossier.name).length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByText(`Project 1 of ${portfolioData.projects.length}`).length,
    ).toBeGreaterThanOrEqual(1);

    // Switch desktop section to How it works -> Stack -> Source
    fireEvent.click(screen.getByRole('button', { name: /02\s*how it works/i }));
    expect(screen.getAllByRole('heading', { name: /how it works/i }).length).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole('button', { name: /03\s*stack/i }));
    expect(screen.getAllByRole('heading', { name: /stack/i }).length).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole('button', { name: /04\s*source/i }));
    expect(screen.getAllByRole('link', { name: /open on github/i }).length).toBeGreaterThanOrEqual(1);

    // Next project navigation fires callback
    const nextButtons = screen.getAllByRole('button', { name: /next project/i });
    fireEvent.click(nextButtons[0]);
    expect(onSelectProject).toHaveBeenCalledWith(portfolioData.projects[1]);

    // Escape closes modal
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });
});
