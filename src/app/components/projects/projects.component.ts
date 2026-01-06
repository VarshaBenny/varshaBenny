import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  responsibilities: string[];
  technologies?: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="section projects">
      <div class="container">
        <h2 class="section-title">Projects</h2>
        <div class="projects-grid">
          <div *ngFor="let project of projects" class="project-card">
            <h3 class="project-title">{{ project.title }}</h3>
            <p class="project-description">{{ project.description }}</p>
            <div class="project-responsibilities">
              <h4 class="responsibilities-title">Responsibilities:</h4>
              <ul class="responsibilities-list">
                <li *ngFor="let resp of project.responsibilities">{{ resp }}</li>
              </ul>
            </div>
            <div *ngIf="project.technologies && project.technologies.length > 0" class="project-technologies">
              <span *ngFor="let tech of project.technologies" class="tech-tag">{{ tech }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
      gap: 2rem;
    }

    .project-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 2rem;
      transition: all 0.3s ease;
    }

    .project-card:hover {
      border-color: var(--accent);
      transform: translateY(-5px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    .project-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 1rem;
      background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .project-description {
      color: var(--text-secondary);
      line-height: 1.8;
      margin-bottom: 1.5rem;
    }

    .project-responsibilities {
      margin-bottom: 1.5rem;
    }

    .responsibilities-title {
      font-size: 1rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 0.75rem;
    }

    .responsibilities-list {
      list-style: none;
      padding: 0;
    }

    .responsibilities-list li {
      color: var(--text-secondary);
      line-height: 1.8;
      margin-bottom: 0.5rem;
      padding-left: 1.5rem;
      position: relative;
    }

    .responsibilities-list li::before {
      content: '▸';
      position: absolute;
      left: 0;
      color: var(--accent);
      font-weight: bold;
    }

    .project-technologies {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border);
    }

    .tech-tag {
      padding: 0.375rem 0.75rem;
      background: var(--bg-tertiary);
      border: 1px solid var(--border);
      border-radius: 4px;
      color: var(--text-secondary);
      font-size: 0.85rem;
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .projects-grid {
        grid-template-columns: 1fr;
      }

      .project-card {
        padding: 1.5rem;
      }
    }
  `]
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Stereo Camera Depth Meter',
      description: 'Developed and evaluated a stereo vision system using a stereo camera and Matlab software for the purpose of estimating image depth, while also examining the underlying mathematical operations and algorithms involved in stereo vision.',
      responsibilities: [
        'Took charge of the depth extraction stage',
        'Completed the 3D reconstruction from disparity map and calibration parameters to obtain point cloud',
        'Performed research on triangulation method to form the depth map',
        'Prepared documentation and proposed an IEEE paper'
      ],
      technologies: ['MATLAB', 'Computer Vision', '3D Reconstruction', 'Stereo Vision']
    }
  ];
}
