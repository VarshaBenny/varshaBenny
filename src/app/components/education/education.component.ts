import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  field: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="education" class="section education">
      <div class="container">
        <h2 class="section-title">Education</h2>
        <div class="education-grid">
          <div *ngFor="let edu of educations" class="education-card">
            <div class="education-header">
              <h3 class="education-degree">{{ edu.degree }}</h3>
              <span class="education-institution">{{ edu.institution }}</span>
            </div>
            <div class="education-field">{{ edu.field }}</div>
            <div class="education-meta">
              <span class="education-period">{{ edu.period }}</span>
              <span class="education-location">{{ edu.location }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .education-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 2rem;
    }

    .education-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 2rem;
      transition: all 0.3s ease;
    }

    .education-card:hover {
      border-color: var(--accent);
      transform: translateY(-5px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    .education-header {
      margin-bottom: 1rem;
    }

    .education-degree {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 0.5rem;
    }

    .education-institution {
      font-size: 1.1rem;
      color: var(--accent);
      font-weight: 500;
    }

    .education-field {
      font-size: 1rem;
      color: var(--text-secondary);
      margin-bottom: 1.5rem;
      line-height: 1.6;
    }

    .education-meta {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      padding-top: 1rem;
      border-top: 1px solid var(--border);
    }

    .education-period,
    .education-location {
      font-size: 0.9rem;
      color: var(--text-tertiary);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .education-period::before {
      content: '📅';
    }

    .education-location::before {
      content: '📍';
    }

    @media (max-width: 768px) {
      .education-grid {
        grid-template-columns: 1fr;
      }

      .education-card {
        padding: 1.5rem;
      }
    }
  `]
})
export class EducationComponent {
  educations: Education[] = [
    {
      degree: 'Master of Science (M.Sc.)',
      institution: 'Technische Universität Darmstadt',
      location: 'Darmstadt, Germany',
      period: '10/2023 – Present',
      field: 'Information and Communication Engineering'
    },
    {
      degree: 'Bachelor of Technology (Honors)',
      institution: 'Rajagiri School of Engineering and Technology',
      location: 'Kochi, India',
      period: '07/2017 – 06/2021',
      field: 'Electronics and Communication Engineering'
    }
  ];
}
