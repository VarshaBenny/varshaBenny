import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="section about">
      <div class="container">
        <h2 class="section-title">About Me</h2>
        <div class="about-content">
          <div class="about-text">
            <p class="about-description">
              Motivated and detail-oriented Master's student in Information and Communication Engineering 
              at TU Darmstadt with hands-on experience in SAP and Web Development. Skilled in building 
              responsive, scalable web applications using Angular, TypeScript, HTML/CSS.
            </p>
            <p class="about-description">
              Passionate about delivering user-focused solutions and enhancing digital experiences. 
              I bring a strong foundation in both technical skills and soft skills, with experience 
              in testing, quality assurance, and system support.
            </p>
            <div class="about-info">
              <div class="info-item">
                <span class="info-label">Location</span>
                <span class="info-value">Darmstadt, Germany</span>
              </div>
              <div class="info-item">
                <span class="info-label">Email</span>
                <a href="mailto:varshabenny100@gmail.com" class="info-value link">varshabenny100&#64;gmail.com</a>
              </div>
              <div class="info-item">
                <span class="info-label">Phone</span>
                <a href="tel:+491639703814" class="info-value link">+49 163 9703814</a>
              </div>
              <div class="info-item">
                <span class="info-label">LinkedIn</span>
                <a href="https://www.linkedin.com/in/varshabenny" target="_blank" class="info-value link">varshabenny</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .section {
      padding: 6rem 0;
      position: relative;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 3rem;
      background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .about-content {
      max-width: 900px;
    }

    .about-description {
      font-size: 1.1rem;
      color: var(--text-secondary);
      line-height: 1.8;
      margin-bottom: 1.5rem;
    }

    .about-info {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
      margin-top: 2rem;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .info-label {
      font-size: 0.875rem;
      color: var(--text-tertiary);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
    }

    .info-value {
      font-size: 1rem;
      color: var(--text-primary);
      font-weight: 500;
    }

    .info-value.link {
      color: var(--accent);
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .info-value.link:hover {
      color: var(--accent-hover);
    }

    @media (max-width: 768px) {
      .section {
        padding: 4rem 0;
      }

      .section-title {
        font-size: 2rem;
        margin-bottom: 2rem;
      }

      .about-info {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AboutComponent {}
