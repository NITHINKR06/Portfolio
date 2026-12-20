import { useMemo, useState } from 'react';
import './mobile.css';
import { portfolioData } from '../data/portfolio';
import type { Project, Skill } from '../data';

const PROJECT_SHORT_NAMES: Record<string, string> = {
  employment: 'ProMarket',
  trafficsense: 'TrafficSense',
  droplink: 'DropLink',
  walrus: 'Walrus',
  codesentinel: 'CodeSentinel',
  gitpulse: 'GitPulse',
  driftguard: 'DriftGuard',
  'chc-secure': 'CHC Secure Files',
};

function getProjectShortName(id: string, title: string): string {
  return PROJECT_SHORT_NAMES[id] ?? title.split(' - ')[0];
}

export function MobileSkills() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>('TypeScript');

  const { groups, total } = useMemo(() => {
    const skillGroups = portfolioData.skills as Skill[];
    const projects = portfolioData.projects as Project[];
    let count = 0;
    const mapped = skillGroups.map((group) => {
      count += group.items.length;
      const items = group.items.map((skill) => {
        const used = projects
          .filter((project) =>
            project.technologies.some(
              (tech) => tech.toLowerCase() === skill.name.toLowerCase(),
            ),
          )
          .map((project) => getProjectShortName(project.id, project.title));

        return {
          ...skill,
          used,
        };
      });

      return {
        category: group.category,
        countLabel: String(group.items.length).padStart(2, '0'),
        items,
      };
    });

    return { groups: mapped, total: count };
  }, []);

  return (
    <section
      id="skills"
      style={{
        position: 'relative',
        width: '100%',
        background: '#F4F1EA',
        color: '#141414',
        fontFamily: 'Inter, system-ui, sans-serif',
        padding: '40px 20px 56px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: '520px', margin: '0 auto' }}>
        <h2
          style={{
            margin: 0,
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '64px',
            lineHeight: 0.9,
            fontWeight: 700,
            letterSpacing: '-0.05em',
          }}
        >
          Skills
          <sup
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '15px',
              fontWeight: 400,
              letterSpacing: 0,
              color: '#D93829',
              verticalAlign: 'top',
              position: 'relative',
              top: '4px',
              marginLeft: '6px',
            }}
          >
            ({total})
          </sup>
        </h2>

        <p
          style={{
            margin: '16px 0 0',
            maxWidth: '330px',
            fontSize: '15.5px',
            lineHeight: 1.55,
            color: '#5E5A54',
          }}
        >
          The tools I build with. Tap one to see which of my projects use it.
        </p>

        {groups.map((group) => {
          const activeItem =
            group.items.find((item) => item.name === selectedSkill) ?? null;

          return (
            <section key={group.category} style={{ marginTop: '48px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '28px',
                    lineHeight: 1,
                    fontWeight: 600,
                    letterSpacing: '-0.03em',
                  }}
                >
                  {group.category}
                </h3>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '13px',
                    color: '#6F6A62',
                  }}
                >
                  {group.countLabel}
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '6px 8px',
                  marginTop: '16px',
                }}
              >
                {group.items.map((skill) => {
                  const isSelected = skill.name === selectedSkill;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        setSelectedSkill(isSelected ? null : skill.name)
                      }
                      style={{
                        minHeight: '84px',
                        border: 0,
                        background: 'transparent',
                        padding: '10px 0',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: '10px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        color: '#141414',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      <img
                        className="mobile-skill-logo"
                        src={skill.logo}
                        alt=""
                        loading="lazy"
                        style={{
                          width: '34px',
                          height: '34px',
                          objectFit: 'contain',
                          filter: isSelected ? 'none' : 'grayscale(1)',
                          opacity: isSelected ? 1 : 0.72,
                        }}
                      />
                      <span
                        style={{
                          fontSize: '14px',
                          lineHeight: 1.2,
                          fontWeight: isSelected ? 600 : 400,
                        }}
                      >
                        {skill.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeItem && (
                <div
                  key={activeItem.name}
                  className="mobile-skill-reveal"
                  style={{ marginTop: '10px', paddingLeft: '2px' }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '21px',
                      fontWeight: 600,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {activeItem.name}
                  </p>

                  {activeItem.used.length > 0 && (
                    <>
                      <p
                        style={{
                          margin: '8px 0 0',
                          fontSize: '13.5px',
                          color: '#6F6A62',
                        }}
                      >
                        Used in {activeItem.used.length} of my projects
                      </p>
                      <p
                        style={{
                          margin: '4px 0 0',
                          fontSize: '16px',
                          lineHeight: 1.5,
                          color: '#141414',
                        }}
                      >
                        {activeItem.used.join(', ')}
                      </p>
                    </>
                  )}

                  <a
                    href={activeItem.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mobile-editorial-link"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      minHeight: '44px',
                      fontSize: '15px',
                      textDecoration: 'none',
                    }}
                  >
                    Read the docs
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 10l6-6M5 4h5v5" />
                    </svg>
                  </a>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
}
