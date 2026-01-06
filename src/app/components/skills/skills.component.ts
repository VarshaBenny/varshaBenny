import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillCategory {
  category: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="section skills">
      <div class="container">
        <h2 class="section-title">Skills</h2>
        <div class="skills-grid">
          <div *ngFor="let category of skillCategories" class="skill-category">
            <h3 class="category-title">{{ category.category }}</h3>
            <div class="skills-list">
              <span *ngFor="let skill of category.skills" class="skill-tag">{{ skill }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills {
      background: var(--bg-secondary);
    }

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .skill-category {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 2rem;
      transition: all 0.3s ease;
    }

    .skill-category:hover {
      border-color: var(--accent);
      transform: translateY(-5px);
    }

    .category-title {
      font-size: 1.3rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--border);
    }

    .skills-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .skill-tag {
      padding: 0.5rem 1rem;
      background: var(--bg-tertiary);
      border: 1px solid var(--border);
      border-radius: 6px;
      color: var(--text-secondary);
      font-size: 0.9rem;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .skill-tag:hover {
      background: var(--accent);
      color: white;
      border-color: var(--accent);
      transform: translateY(-2px);
    }

    @media (max-width: 768px) {
      .skills-grid {
        grid-template-columns: 1fr;
      }

      .skill-category {
        padding: 1.5rem;
      }
    }
  `]
})
export class SkillsComponent {
  skillCategories: SkillCategory[] = [
    {
      category: 'Web and Frontend',
      skills: ['Angular', 'TypeScript', 'HTML', 'CSS', 'JavaScript']
    },
    {
      category: 'Backend',
      skills: ['Python', 'C++', 'Azure DevOps', 'UC4', 'SAP Modules (BW, PGL 10, 20, 30, 40)']
    },
    {
      category: 'Database',
      skills: ['SQL', 'SAP BW', 'Microsoft Analysis']
    },
    {
      category: 'Software & Tools',
      skills: ['Postman', 'JIRA', 'ServiceNow', 'OneRes', 'Amadeus Altea Inventory', 'Microsoft Office 365', 'AutoCAD', 'PSpice Tool', 'MATLAB']
    },
    {
      category: 'UX & Design',
      skills: ['User Experience Design (UX)', 'Figma', 'Adobe XD']
    },
    {
      category: 'Soft Skills',
      skills: ['Communication', 'Team Collaboration', 'Leadership', 'Problem Solving', 'Adaptability', 'Time Management', 'Critical Thinking', 'Mentorship', 'Attention to Detail', 'Conflict Resolution']
    },
    {
      category: 'Languages',
      skills: ['English (C1)', 'Malayalam (C2)', 'German (B1)', 'Hindi (B2)']
    }
  ];
}
