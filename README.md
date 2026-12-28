# SANJIT RANBHISE — DEVELOPER PORTFOLIO

> A modern developer portfolio showcasing my technical skills, software projects, certifications, achievements, and community contributions, with a subtle Naruto Shippuden-inspired visual identity.

---

## 1. Project Overview

This project is my personal developer portfolio.

The objective is to establish a professional online presence where recruiters, developers, and potential collaborators can explore my technical background, projects, achievements, and experiences.

The portfolio should communicate my identity as a Computer Science and Engineering student interested in:

- Full-Stack Web Development
- Artificial Intelligence and Machine Learning
- Cloud Computing
- Cybersecurity
- Software Engineering

The website must be professional, responsive, interactive, visually distinctive, and easy to maintain.

## 2. Design Philosophy — Naruto Shippuden Inspired

The website must have a carefully designed Naruto Shippuden-inspired aesthetic.

**IMPORTANT:** Anime inspiration is a core part of this portfolio's identity. Do not remove it or reduce the website to a generic developer portfolio.

Use Naruto references as a sophisticated design language rather than making the website look like an anime fan page.

### Main character inspirations

**Kakashi Hatake — Overall Identity**
- Minimal, intelligent, calm, and mysterious atmosphere.
- Dark visual theme.
- Clean layouts and sophisticated typography.

**Itachi Uchiha — Visual Identity**
- Sharingan-inspired visual elements.
- Subtle red accents.
- Carefully placed visual effects.
- Dark and cinematic atmosphere.

**Minato Namikaze — Motion and Interactions**
- Smooth transitions.
- Fast and responsive interactions.
- Elegant animations.
- Dynamic but controlled movement.

**Naruto Universe — Hidden Details**
- Subtle references to the Naruto universe.
- Hidden symbols and easter eggs throughout the experience.
- Small interactive discoveries for visitors.
- References should reward fans without distracting other visitors.

### Visual guidelines

- Dark-first interface.
- Black, charcoal, deep red, and carefully selected accent colors.
- Subtle gradients and atmospheric backgrounds.
- Professional typography.
- Smooth scrolling and section transitions.
- Custom hover interactions.
- Responsive design.
- Avoid excessive animations, clutter, and unnecessary effects.

Do not use copyrighted anime artwork as decorative website assets without appropriate permission. Prefer original CSS effects, abstract symbols, and custom-inspired visual elements.

## 3. Technology Stack

Use the following technologies:

| Technology | Purpose |
|---|---|
| React | Frontend development |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Tailwind CSS | Styling |
| Motion | Animations and transitions |
| Lucide React | Icons |
| Git & GitHub | Version control |
| Vercel | Deployment |

Use a clean, modular, maintainable architecture.

Avoid unnecessary libraries and dependencies.

## 4. Website Sections

Build the portfolio with the following sections:

### 4.1 Home / Hero
- Display my full name: Sanjit Sanjay Ranbhise.
- Professional introduction.
- Profile photograph.
- Clear introduction to my technical interests.
- Resume download option.
- Links to GitHub and LinkedIn.
- Strong visual identity with subtle anime-inspired details.

### 4.2 About Me
- Personal introduction.
- Educational background.
- Technical interests.
- Career direction.
- Relevant community involvement.

Use `content/about.md` as the primary content source.

### 4.3 Technical Skills
Organize skills into meaningful categories:

- Programming Languages
- Frontend Development
- Backend Development
- Databases
- AI/ML
- Developer Tools

Use `content/skills.md` as the primary content source.

Do not display technologies as advanced skills unless supported by the source content.

### 4.4 Projects
Showcase exactly two featured projects:

**SwachhDoot**
- Smart Waste Management System.
- Explain the problem, solution, features, contribution, and technology stack.
- Highlight my individual technical contribution.

**CiviSense**
- Intelligent Civic Technology Solution.
- Highlight my AI/ML development and deployment contribution.
- Explain the technologies and relevant implementation details.

Use `content/projects.md` and the available project assets.

Do not invent project features, statistics, deployment status, or achievements.

### 4.5 Events and Technical Activities
Showcase my participation in technical events, conferences, hackathons, and community activities.

Use `content/events.md` and the corresponding folders inside `assets/events/`.

Display event photographs in an attractive gallery.

### 4.6 Cybersecurity Activities
Showcase my involvement in the Quick Heal Foundations Cyber Warrior's Club at DYP-ATU.

Include:
- My role and responsibilities.
- Cybersecurity awareness initiatives.
- Awareness presentations.
- Community outreach.
- Photographs and recognition material.

Use `content/cybersecurity.md` and the available cybersecurity assets.

Clearly distinguish my individual contribution from collective initiative statistics.

### 4.7 Certificates and Achievements
Create a certificate gallery.

Requirements:
- Discover actual certificate files in `assets/certificates/`.
- Organize certificates into suitable categories.
- Extract available certificate details.
- Provide certificate previews.
- Allow visitors to download original PDF files.
- Include category filters and search.
- Do not invent certificate names, issuers, dates, or credential IDs.
- Do not display empty categories.

Use `content/certificates.md` as the section specification.

### 4.8 Contact and Social Links
Include:
- LinkedIn
- GitHub
- Instagram
- Cyber Warrior's Club social profile
- Email

Use `content/social-links.md`.

Make all verified links clickable. Include a copy-email interaction.

## 5. Project Folder Structure

Use the following structure as the project reference.

```text
Sanjit-Portfolio/
│
├── assets/
│   ├── profile/
│   │   └── profile-photo.jpeg
│   │
│   ├── certificates/
│   │
│   ├── cybersecurity/
│   │
│   ├── events/
│   │   ├── AWS_SCD-Kolhapur/
│   │   ├── AWS_SCD-Pune/
│   │   ├── SIH_Inter-college/
│   │   ├── Wordcamp_Asia/
│   │   └── Wordcamp_Kolhapur/
│   │
│   ├── projects/
│   │
│   └── resume/
│
├── content/
│   ├── about.md
│   ├── certificates.md
│   ├── cybersecurity.md
│   ├── events.md
│   ├── projects.md
│   ├── skills.md
│   └── social-links.md
│
└── README.md
```

This represents the current content and asset organization. You may recommend consistent lowercase naming, but preserve existing files and update all references if any folders or filenames are renamed.

Generate the application source structure separately.

## 6. Asset Management Rules

All personal assets are stored inside the `assets/` directory.

Follow these rules:

1. Inspect available assets before building the website.
2. Use the actual profile photograph.
3. Use actual event photographs in their corresponding sections.
4. Use original certificate files for previews and downloads.
5. Use project screenshots where available.
6. Do not replace personal assets with random stock photographs.
7. Do not generate fake certificates, event photographs, or project screenshots.
8. Preserve original files.
9. Optimize image sizes for website performance without unnecessarily reducing quality.
10. Use descriptive filenames where practical.

## 7. Content Accuracy Rules

The Markdown files inside `content/` are the primary reference for personal information.

- Read the relevant Markdown files before implementing each section.
- Do not invent education details, achievements, responsibilities, or experience.
- Do not exaggerate technical proficiency.
- Do not claim that a project is deployed unless deployment is verified.
- Do not claim AI or GPS features for SwachhDoot.
- For SwachhDoot, present my individual technical contribution without mentioning a team name or team size.
- For CiviSense, accurately highlight my AI/ML development and deployment role.
- Distinguish personal contributions from collective community achievements.
- Do not publish private information that is not intended for public display.

If information is missing, ask before adding it.

## 8. User Experience and Functionality

The website must include:

- Fully responsive navigation.
- Smooth scrolling.
- Functional navigation links.
- Working project links where available.
- Certificate preview and download.
- Search and category filtering for certificates.
- Interactive event gallery.
- Functional social links.
- Resume download.
- Accessible buttons and controls.
- Appropriate loading and error states.
- Mobile-friendly layouts.

Every interactive element must work. Avoid decorative buttons that do nothing.

## 9. Performance and Accessibility

- Optimize images and assets.
- Avoid unnecessary JavaScript.
- Use semantic HTML.
- Follow accessible color contrast.
- Provide alternative text for meaningful images.
- Support keyboard navigation.
- Avoid excessive animation.
- Respect reduced-motion preferences.
- Optimize production build performance.
- Ensure the site works across modern browsers.

## 10. Development Workflow

Follow this development process:

**Phase 1 — Project Inspection**
- Inspect the existing folder structure.
- Read all Markdown content files.
- Identify available images, PDFs, and other assets.
- Report missing or unclear information.
- Do not begin generating the entire website immediately.

**Phase 2 — Planning**
- Propose the application architecture.
- Define reusable components.
- Establish the color palette and typography.
- Plan the Naruto-inspired visual system.
- Plan responsive layouts.

**Phase 3 — Implementation**
- Initialize the React, TypeScript, and Vite project.
- Configure Tailwind CSS and Motion.
- Build the website section by section.
- Integrate actual personal content and assets.
- Implement functional interactions.

**Phase 4 — Testing**
- Check every section.
- Test navigation and external links.
- Verify certificate previews and downloads.
- Test responsive layouts.
- Check browser console errors.
- Verify production build.

**Phase 5 — Deployment**
- Prepare the GitHub repository.
- Push the project to GitHub.
- Deploy using Vercel.
- Verify the deployed website.

## 11. GitHub and Deployment

The project should be maintained using Git and GitHub.

Use meaningful commit messages and maintain a clean repository.

Deploy the production version through Vercel.

Never expose API keys, passwords, private credentials, or environment variables in the public repository.

## 12. Future Improvements

Potential future additions:

- Blog and technical writing section.
- Dedicated project detail pages.
- Interactive terminal-inspired component.
- Additional anime-inspired easter eggs.
- Dark/light theme option.
- More project showcases.
- Contact form with appropriate backend integration.

## 13. Final Instructions for the AI Development Agent

Before writing code:

1. Inspect the entire project directory.
2. Read every Markdown file in `content/`.
3. Inspect the actual contents of `assets/`.
4. Understand the portfolio's personal and technical context.
5. Present a proposed architecture and design plan.

Do not fabricate information or assets.

Do not replace the chosen Naruto Shippuden-inspired identity with a generic template.

Build the portfolio progressively, maintain clean code, and verify each section before moving forward.

**Final goal:** Create a memorable, professional, technically impressive developer portfolio that reflects my personality, technical journey, projects, and Naruto Shippuden-inspired creative identity.