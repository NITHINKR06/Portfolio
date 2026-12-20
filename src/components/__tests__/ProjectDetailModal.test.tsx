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

  it('displays thumbnail switcher and switches active image when project has multiple screenshots', () => {
    const walrus = portfolioData.projects.find((p) => (p.screenshots?.length ?? 0) > 1);
    expect(walrus).toBeDefined();
    if (!walrus) return;

    render(
      <ProjectDetailModal
        project={walrus}
        projects={portfolioData.projects}
        onSelectProject={vi.fn()}
        onClose={vi.fn()}
      />,
    );

    const thumbButtons = screen.getAllByRole('button', { name: /view screenshot 2 of/i });
    expect(thumbButtons.length).toBeGreaterThanOrEqual(1);
    fireEvent.click(thumbButtons[0]);
    expect(screen.getAllByText(`Screen 2 of ${walrus.screenshots!.length}`).length).toBeGreaterThanOrEqual(1);

    // Expanding a screenshot opens the lightbox and Escape closes only the lightbox first
    const expandButtons = screen.getAllByRole('button', { name: /expand screenshot/i });
    fireEvent.click(expandButtons[0]);
    expect(screen.getByRole('button', { name: /close expanded preview/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('button', { name: /close expanded preview/i })).not.toBeInTheDocument();
  });
});
