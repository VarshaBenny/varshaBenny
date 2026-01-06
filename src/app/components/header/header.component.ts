import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header [class.scrolled]="isScrolled" class="header">
      <nav class="nav container">
        <div class="logo">
          <span class="logo-text">VB</span>
        </div>
        <ul class="nav-links">
          <li><a href="#about" (click)="scrollTo('about', $event)">About</a></li>
          <li><a href="#experience" (click)="scrollTo('experience', $event)">Experience</a></li>
          <li><a href="#education" (click)="scrollTo('education', $event)">Education</a></li>
          <li><a href="#skills" (click)="scrollTo('skills', $event)">Skills</a></li>
          <li><a href="#projects" (click)="scrollTo('projects', $event)">Projects</a></li>
          <li><a href="#contact" (click)="scrollTo('contact', $event)">Contact</a></li>
        </ul>
        <button class="mobile-menu-btn" (click)="toggleMobileMenu()" [attr.aria-label]="'Toggle menu'">
          <span [class.active]="mobileMenuOpen"></span>
          <span [class.active]="mobileMenuOpen"></span>
          <span [class.active]="mobileMenuOpen"></span>
        </button>
      </nav>
      <div class="mobile-menu" [class.open]="mobileMenuOpen">
        <ul>
          <li><a href="#about" (click)="scrollTo('about', $event)">About</a></li>
          <li><a href="#experience" (click)="scrollTo('experience', $event)">Experience</a></li>
          <li><a href="#education" (click)="scrollTo('education', $event)">Education</a></li>
          <li><a href="#skills" (click)="scrollTo('skills', $event)">Skills</a></li>
          <li><a href="#projects" (click)="scrollTo('projects', $event)">Projects</a></li>
          <li><a href="#contact" (click)="scrollTo('contact', $event)">Contact</a></li>
        </ul>
      </div>
    </header>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      background: rgba(10, 10, 10, 0.8);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
      transition: all 0.3s ease;
    }

    .header.scrolled {
      background: rgba(10, 10, 10, 0.95);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }

    .nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      height: 70px;
    }

    .logo {
      font-size: 1.5rem;
      font-weight: 700;
      background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .nav-links {
      display: flex;
      list-style: none;
      gap: 2rem;
    }

    .nav-links a {
      color: var(--text-secondary);
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
      position: relative;
    }

    .nav-links a:hover {
      color: var(--text-primary);
    }

    .nav-links a::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 0;
      height: 2px;
      background: linear-gradient(135deg, var(--gradient-start), var(--gradient-end));
      transition: width 0.3s ease;
    }

    .nav-links a:hover::after {
      width: 100%;
    }

    .mobile-menu-btn {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
    }

    .mobile-menu-btn span {
      width: 25px;
      height: 2px;
      background: var(--text-primary);
      transition: all 0.3s ease;
    }

    .mobile-menu-btn span.active:nth-child(1) {
      transform: rotate(45deg) translate(8px, 8px);
    }

    .mobile-menu-btn span.active:nth-child(2) {
      opacity: 0;
    }

    .mobile-menu-btn span.active:nth-child(3) {
      transform: rotate(-45deg) translate(7px, -7px);
    }

    .mobile-menu {
      display: none;
      background: var(--bg-secondary);
      border-top: 1px solid var(--border);
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s ease;
    }

    .mobile-menu.open {
      max-height: 300px;
    }

    .mobile-menu ul {
      list-style: none;
      padding: 1rem 2rem;
    }

    .mobile-menu li {
      margin: 1rem 0;
    }

    .mobile-menu a {
      color: var(--text-secondary);
      text-decoration: none;
      font-weight: 500;
      display: block;
      padding: 0.5rem 0;
      transition: color 0.3s ease;
    }

    .mobile-menu a:hover {
      color: var(--text-primary);
    }

    @media (max-width: 768px) {
      .nav-links {
        display: none;
      }

      .mobile-menu-btn {
        display: flex;
      }

      .mobile-menu {
        display: block;
      }

      .nav {
        padding: 1rem;
      }
    }
  `]
})
export class HeaderComponent {
  isScrolled = false;
  mobileMenuOpen = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  scrollTo(section: string, event: Event) {
    event.preventDefault();
    this.mobileMenuOpen = false;
    const element = document.getElementById(section);
    if (element) {
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
}
