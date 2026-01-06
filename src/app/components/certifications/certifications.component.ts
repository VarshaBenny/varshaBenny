import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  score?: string;
}

interface Award {
  title: string;
  issuer: string;
}

interface Training {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

interface Workshop {
  title: string;
  institution: string;
  date: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="certifications" class="section certifications">
      <div class="container">
        <h2 class="section-title">Certifications & Achievements</h2>
        
        <div class="section-subtitle">Certifications</div>
        <div class="certifications-grid">
          <div *ngFor="let cert of certifications" class="cert-card">
            <h3 class="cert-title">{{ cert.title }}</h3>
            <div class="cert-issuer">{{ cert.issuer }}</div>
            <div class="cert-meta">
              <span class="cert-date">{{ cert.date }}</span>
              <span *ngIf="cert.score" class="cert-score">Score: {{ cert.score }}</span>
            </div>
          </div>
        </div>

        <div class="section-subtitle">Awards</div>
        <div class="awards-grid">
          <div *ngFor="let award of awards" class="award-card">
            <h3 class="award-title">{{ award.title }}</h3>
            <div class="award-issuer">{{ award.issuer }}</div>
          </div>
        </div>

        <div class="section-subtitle">Industrial Training</div>
        <div class="training-grid">
          <div *ngFor="let training of trainings" class="training-card">
            <h3 class="training-title">{{ training.title }}</h3>
            <div class="training-company">{{ training.company }}</div>
            <div class="training-meta">
              <span class="training-period">{{ training.period }}</span>
              <span class="training-location">{{ training.location }}</span>
            </div>
            <ul class="training-description">
              <li *ngFor="let desc of training.description">{{ desc }}</li>
            </ul>
          </div>
        </div>

        <div class="section-subtitle">Seminars & Workshops</div>
        <div class="workshops-grid">
          <div *ngFor="let workshop of workshops" class="workshop-card">
            <h3 class="workshop-title">{{ workshop.title }}</h3>
            <div class="workshop-institution">{{ workshop.institution }}</div>
            <div class="workshop-date">{{ workshop.date }}</div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .certifications {
      background: var(--bg-secondary);
    }

    .section-subtitle {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--text-primary);
      margin: 3rem 0 1.5rem 0;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid var(--border);
    }

    .section-subtitle:first-of-type {
      margin-top: 0;
    }

    .certifications-grid,
    .awards-grid,
    .training-grid,
    .workshops-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .cert-card,
    .award-card,
    .training-card,
    .workshop-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.5rem;
      transition: all 0.3s ease;
    }

    .cert-card:hover,
    .award-card:hover,
    .training-card:hover,
    .workshop-card:hover {
      border-color: var(--accent);
      transform: translateY(-3px);
    }

    .cert-title,
    .award-title,
    .training-title,
    .workshop-title {
      font-size: 1.2rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 0.5rem;
    }

    .cert-issuer,
    .award-issuer,
    .training-company,
    .workshop-institution {
      color: var(--accent);
      font-weight: 500;
      margin-bottom: 0.75rem;
    }

    .cert-meta,
    .training-meta {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      margin-top: 0.75rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--border);
    }

    .cert-date,
    .cert-score,
    .training-period,
    .training-location,
    .workshop-date {
      font-size: 0.875rem;
      color: var(--text-tertiary);
    }

    .cert-score {
      color: var(--accent);
    }

    .training-description {
      list-style: none;
      padding: 0;
      margin-top: 1rem;
    }

    .training-description li {
      color: var(--text-secondary);
      line-height: 1.8;
      margin-bottom: 0.5rem;
      padding-left: 1.5rem;
      position: relative;
    }

    .training-description li::before {
      content: '▸';
      position: absolute;
      left: 0;
      color: var(--accent);
      font-weight: bold;
    }

    @media (max-width: 768px) {
      .certifications-grid,
      .awards-grid,
      .training-grid,
      .workshops-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CertificationsComponent {
  certifications: Certification[] = [
    {
      title: 'Product Design and Manufacturing',
      issuer: 'NPTEL Certification, Indian Institute of Technology Kanpur',
      date: 'Apr 2021',
      score: '92%'
    },
    {
      title: 'Electronic Systems for Cancer Diagnosis',
      issuer: 'NPTEL Online Certification, Indian Institute of Science',
      date: 'Apr 2020',
      score: '97%'
    }
  ];

  awards: Award[] = [
    {
      title: 'Merit Award for Academic Excellence',
      issuer: 'Rajagiri School of Engineering and Technology'
    },
    {
      title: 'Certificate of Merit – Honors List',
      issuer: 'Rajagiri School of Engineering and Technology'
    }
  ];

  trainings: Training[] = [
    {
      title: 'IoT Training',
      company: 'PACE Labs',
      location: 'Kochi, India',
      period: '07/2019',
      description: [
        'Gained practical knowledge in Internet of Things (IoT).',
        'Learned to work with the Arduino IDE platform for embedded system development.'
      ]
    },
    {
      title: 'Electronics Manufacturing',
      company: 'Keltron Controls',
      location: 'Aroor, India',
      period: '06/2018',
      description: [
        'Acquired insights into the production processes and safety protocols of electronic components.',
        'Observed manufacturing techniques for devices like resistors and capacitors.'
      ]
    }
  ];

  workshops: Workshop[] = [
    {
      title: 'Neuro Linguistic Programming',
      institution: 'National Institute of Technology Calicut - Tathva\'19',
      date: '10/2019'
    },
    {
      title: 'Advanced Python and Neural Networks',
      institution: 'Rajagiri School of Engineering and Technology - Abhiyanthriki\'19',
      date: '03/2019'
    },
    {
      title: 'Neural Networking',
      institution: 'National Institute of Technology Calicut - ATREYA\'19',
      date: '02/2019'
    }
  ];
}
