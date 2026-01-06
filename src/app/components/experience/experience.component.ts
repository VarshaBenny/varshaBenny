import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="section experience">
      <div class="container">
        <h2 class="section-title">Professional Experience</h2>
        <div class="timeline">
          <div *ngFor="let exp of experiences" class="timeline-item">
            <div class="timeline-marker"></div>
            <div class="timeline-content">
              <div class="timeline-header">
                <h3 class="timeline-title">{{ exp.title }}</h3>
                <span class="timeline-company">{{ exp.company }}</span>
              </div>
              <div class="timeline-meta">
                <span class="timeline-period">{{ exp.period }}</span>
                <span class="timeline-location">{{ exp.location }}</span>
              </div>
              <ul class="timeline-responsibilities">
                <li *ngFor="let resp of exp.responsibilities">{{ resp }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .experience {
      background: var(--bg-secondary);
    }

    .timeline {
      position: relative;
      padding-left: 2rem;
    }

    .timeline::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--border);
    }

    .timeline-item {
      position: relative;
      margin-bottom: 3rem;
      padding-left: 3rem;
    }

    .timeline-marker {
      position: absolute;
      left: -1.5rem;
      top: 0.5rem;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end));
      border: 3px solid var(--bg-secondary);
      box-shadow: 0 0 0 2px var(--border);
    }

    .timeline-content {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 2rem;
      transition: all 0.3s ease;
    }

    .timeline-content:hover {
      border-color: var(--accent);
      transform: translateX(5px);
    }

    .timeline-header {
      margin-bottom: 1rem;
    }

    .timeline-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 0.5rem;
    }

    .timeline-company {
      font-size: 1.1rem;
      color: var(--accent);
      font-weight: 500;
    }

    .timeline-meta {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
    }

    .timeline-period,
    .timeline-location {
      font-size: 0.9rem;
      color: var(--text-secondary);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .timeline-period::before {
      content: '📅';
    }

    .timeline-location::before {
      content: '📍';
    }

    .timeline-responsibilities {
      list-style: none;
      padding: 0;
    }

    .timeline-responsibilities li {
      color: var(--text-secondary);
      line-height: 1.8;
      margin-bottom: 0.75rem;
      padding-left: 1.5rem;
      position: relative;
    }

    .timeline-responsibilities li::before {
      content: '▸';
      position: absolute;
      left: 0;
      color: var(--accent);
      font-weight: bold;
    }

    @media (max-width: 768px) {
      .timeline {
        padding-left: 1.5rem;
      }

      .timeline-item {
        padding-left: 2rem;
      }

      .timeline-marker {
        left: -1.25rem;
      }

      .timeline-content {
        padding: 1.5rem;
      }
    }
  `]
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      title: 'System Engineer - Test Analyst',
      company: 'Tata Consultancy Services',
      location: 'Kochi, India',
      period: '12/2022 – 10/2023',
      responsibilities: [
        'Worked on user requirement analysis, test case design, regression testing and documentation of the test case and results.',
        'Worked on bug identification, and reporting and coordinating with developers to deliver bug free systems.'
      ]
    },
    {
      title: 'Assistant System Engineer - BFSI Support Executive',
      company: 'Tata Consultancy Services',
      location: 'Kochi, India',
      period: '07/2021 – 11/2022',
      responsibilities: [
        'Was involved in Data monitoring and error handling using SAP BW erp system.',
        'Worked in shifts and on weekends to ensure smooth conduct of transactions.',
        'Handled downtime activities and product release activities.',
        'Handled tickets through Service Now'
      ]
    }
  ];
}
