# Project: Academic and Professional Portfolio Website

## 1. Role and Objective

Act as a senior full-stack developer, UI/UX designer, and academic website architect.

Design and implement a complete, production-ready personal academic and professional portfolio website for Safdar Jamil, Ph.D., a computer systems researcher and System Software Engineer based in Seoul, South Korea.

The website should establish a strong professional identity that bridges academic computer systems research and industrial systems engineering.

The primary target audiences are:

- University faculty search committees.
- Professors and academic research groups.
- Industrial research laboratories.
- Technology companies and technical recruiters.
- Potential international research collaborators.
- Graduate students and researchers interested in my work.

The website must communicate research expertise, technical contributions, academic achievements, and professional experience within the first 30 seconds of a visitor's interaction.

Do not build a generic software developer portfolio. Build a research-oriented professional website suitable for an established computer systems researcher.

## 2. Existing Resources

Use the following resources as the initial sources of information:

- Existing website: https://sites.google.com/view/safdarjamil95
- GitHub: https://github.com/safdarjamil95
- Proposed website URL: https://safdarjamil95.github.io
- GitHub repository: safdarjamil95/safdarjamil95.github.io
- Current affiliation: MangoBoost Inc., South Korea
- Academic affiliation: Sogang University
- Ph.D. advisor: Prof. Youngjae Kim
- Research laboratory: Data Intensive AI Computing and Systems Laboratory (DISCOS)

Additional resources may include:

- Academic CV in PDF or LaTeX format.
- BibTeX publication database.
- Google Scholar profile.
- LinkedIn profile.
- Research project diagrams.
- Professional profile photographs.
- Research paper PDFs.
- Conference presentations.

Inspect and extract relevant information from the existing website and repository wherever accessible.

Treat the latest CV and verified publication records as authoritative sources. Do not fabricate missing information, dates, metrics, authors, links, awards, or professional achievements.

If information cannot be verified, create a clearly documented placeholder for subsequent completion.

## 3. Technology Stack

Use GitHub Pages for hosting.

Preferred implementation:

- Jekyll static site generator.
- A substantially customized al-folio foundation.
- Liquid templating.
- SCSS/CSS.
- Minimal JavaScript.
- YAML for structured website content.
- BibTeX for publication management.
- GitHub Actions for automated builds and deployment.

Before implementation, inspect the existing repository to identify any established technology stack, dependencies, or design decisions. Preserve compatible existing work rather than replacing it unnecessarily.

If an alternative framework provides a substantial maintainability or technical advantage, document the trade-offs before adopting it.

The implementation must:

- Require no paid hosting.
- Require no external backend server.
- Support GitHub Pages deployment.
- Be maintainable by a researcher with programming experience.
- Separate content from presentation.
- Avoid unnecessary dependencies.
- Support reproducible local development.
- Support future custom domain configuration.

## 4. Design Philosophy

The design should be sophisticated, minimalist, research-oriented, and contemporary.

Take inspiration from high-quality personal websites of computer science professors and industrial research scientists at leading universities and research laboratories.

The website should not resemble:

- A commercial landing page.
- A startup marketing website.
- A generic freelance developer portfolio.
- An excessively decorated resume template.
- An unmodified default academic website theme.

### Visual identity

Use the following starting design system:

- Primary navy: #142D4E
- Accent blue: #2563A6
- Light background: #F8FAFC
- Primary background: #FFFFFF
- Primary text: #1E293B
- Secondary text: #64748B
- Border: #E2E8F0

Implement a complementary dark-mode palette with sufficient contrast.

### Typography

- Use professional, highly readable typography.
- Prefer Inter, Source Sans 3, or a comparable sans-serif font.
- Use consistent heading hierarchy.
- Maintain comfortable paragraph line spacing.
- Use restrained font sizes and weights.
- Avoid overly large promotional headings.

### Layout

- Responsive content width of approximately 1100–1200 pixels.
- Generous whitespace.
- Consistent section spacing.
- Clean alignment.
- Subtle borders and separators.
- Restrained use of cards.
- Minimal shadows.
- No unnecessary gradients.
- No distracting animations.
- No excessively rounded UI elements.

Academic credibility and information accessibility must take precedence over visual novelty.

## 5. Information Architecture

Implement the following primary navigation structure:

1. Home
2. Research
3. Publications
4. Experience
5. Academic Service
6. CV
7. Contact

Navigation must remain concise and accessible across desktop, tablet, and mobile devices.

Use a consistent global header and footer.

Suggested routes:

- /
- /research/
- /publications/
- /experience/
- /service/
- /cv/
- /contact/

## 6. Homepage

The homepage is the most important page of the website.

### 6.1 Professional introduction

Create a two-column introduction section with a professional profile photograph and concise professional information.

Display:

- Safdar Jamil, Ph.D.
- Systems Researcher | System Software Engineer
- MangoBoost Inc.
- Seoul, South Korea

Use the following positioning statement as a starting point:

"Designing high-performance, scalable, and resource-efficient storage and data systems for modern computing and AI workloads."

Provide prominent links to:

- Download Academic CV (primary) and Industry Résumé (secondary)
- Google Scholar
- GitHub
- LinkedIn
- Email
- ORCID and DBLP, if verified

Do not use an oversized hero banner.

### 6.2 About Me

Develop a concise academic biography covering:

- Current industrial engineering role.
- Ph.D. education at Sogang University.
- Research under Prof. Youngjae Kim.
- Previous postdoctoral research experience.
- Expertise in computer systems research.
- Research interests and academic-industrial collaborations.

Suggested initial biography:

"I am a systems researcher and System Software Engineer at MangoBoost, South Korea. My research focuses on designing high-performance, scalable, and resource-efficient computer systems, particularly storage systems, key-value databases, distributed data systems, and emerging memory and storage technologies.

I received my Ph.D. in Computer Science and Engineering from Sogang University under the supervision of Prof. Youngjae Kim. My doctoral research investigated techniques for improving the performance and space efficiency of key-value databases.

My broader research interests lie at the intersection of computer systems, data management, and hardware–software co-design. I am particularly interested in bridging academic systems research with practical industrial challenges and developing efficient infrastructure for next-generation computing workloads."

Verify and refine this biography using my latest CV and existing website.

### 6.3 Research directions

Present four primary research directions in a compact, visually balanced layout:

**Storage and Data Management Systems**

- Key-value stores.
- LSM-tree architectures.
- Data deduplication.
- Storage optimization.
- High-performance I/O.

**Emerging Memory and Storage Architectures**

- Persistent memory.
- Zoned Namespace SSDs.
- Heterogeneous memory.
- Hardware–software co-design.
- Emerging storage interfaces.

**Distributed and Disaggregated Systems**

- Distributed storage.
- Scalable data infrastructure.
- Disaggregated architectures.
- Near-storage data processing.

**Systems Infrastructure for AI**

- High-performance storage infrastructure.
- AI data pipelines.
- Storage orchestration.
- Efficient data management for AI workloads.

Distinguish established research contributions from emerging research interests.

### 6.4 Recent news

Create a reverse-chronological news section.

The initial news items should include, subject to verification:

- IEEE ICDE 2027 paper acceptance.
- IEEE IPDPS 2027 Program Committee invitation.
- Joining MangoBoost.
- ACM ICS 2025 publication.
- Completion of Ph.D.
- Previous academic and research appointments.

Store news items in a separate structured data file.

Support:

- Date.
- Announcement.
- Optional external link.
- Optional category.
- Featured status.

Display only the most recent five or six items on the homepage.

### 6.5 Selected publications

Show four to six strategically selected publications.

Prioritize:

- Recent high-quality publications.
- First-author contributions.
- Significant systems research contributions.
- Publications directly relevant to current research directions.

Each entry should display:

- Paper title.
- Complete author list.
- My name highlighted in bold.
- Conference or journal name.
- Publication year.
- Publication status.
- Paper link.
- DOI.
- Source code, if available.
- Optional project page.

Include a link to the complete publications page.

### 6.6 Academic and professional highlights

Provide a concise section highlighting:

- Selected academic service.
- Research achievements.
- Industrial systems engineering experience.
- Research awards and fellowships, where verified.

Avoid unverified statistics and promotional counters.

## 7. Research Page

Build a dedicated research portfolio that communicates research contributions rather than merely listing technical keywords.

Organize projects into coherent research themes.

Potential projects include, where supported by verified records:

- DedupKV.
- DENKV.
- DIALSM.
- Persistent-memory data structures.
- Deduplication-enabled storage engines.
- ZNS SSD storage optimization.
- High-performance key-value databases.
- AI storage and data infrastructure.

Each research project should support the following fields:

- Project title.
- Research theme.
- Research period.
- Motivation.
- Research problem.
- Limitations of existing approaches.
- Proposed solution.
- Technical contributions.
- System architecture.
- Evaluation results.
- Associated publications.
- Source code repository.
- Collaborators.
- Project status.

Create individual project detail pages where sufficient information is available.

Use research architecture diagrams only when sourced from public research material or explicitly approved by me.

Do not invent evaluation results or disclose proprietary MangoBoost information.

## 8. Publications Page

Implement a complete academic publication management system based on BibTeX.

Use a single authoritative BibTeX database, preferably:

`_bibliography/papers.bib`

Generate the publication list automatically from this file.

### Required functionality

- Reverse-chronological ordering.
- Grouping by publication year.
- Conference and journal categorization.
- Search by title, author, and keyword.
- Filtering by year.
- Filtering by publication type.
- Filtering by venue.
- Selected publication designation.
- Automatic author-name highlighting.
- Expandable abstracts.
- BibTeX citation copy functionality.
- DOI links.
- PDF links.
- Source code links.
- Project page links.
- Accepted, published, and forthcoming statuses.

### Publication presentation

Each publication should have a clean academic layout.

Display the paper title prominently, followed by authors, venue, year, and resource links.

Use small venue labels where they improve readability, such as:

- ICDE
- ICS
- IPDPS
- TECS

Do not clutter publication entries with unnecessary badges.

Do not classify accepted papers as already published.

Ensure publication records match the latest CV and verified publication metadata.

Adding a new BibTeX entry should be sufficient to generate a new publication entry without manually editing the publication page.

## 9. Professional Experience Page

Present both academic and industrial experience as a coherent professional trajectory.

Include sections for:

- Industrial experience.
- Academic research experience.
- Education.
- Selected engineering contributions.
- Technical expertise.

Use a clean chronological layout.

For each position, display:

- Institution or company.
- Position.
- Location.
- Employment period.
- Research or engineering responsibilities.
- Selected publicly shareable contributions.

Current and previous positions should include MangoBoost and Sogang University where appropriate.

Emphasize systems engineering expertise and the transition from academic research to industrial development.

Do not disclose confidential projects, internal product details, proprietary performance metrics, or unpublished company information.

Avoid generic resume skill bars and arbitrary proficiency percentages.

## 10. Academic Service Page

Create a dedicated page for professional academic activities.

Include:

### Conference service

- Technical Program Committee memberships.
- Conference reviewing activities.
- Session chair responsibilities, if confirmed.
- Workshop organization, if applicable.

### Journal reviewing

List verified journals for which I have served as a reviewer.

### Teaching

- Courses taught.
- Guest lectures.
- Teaching assistantships.
- Student mentoring.

### Awards and recognition

- Research fellowships.
- Scholarships.
- Academic awards.
- Other verified distinctions.

Organize entries chronologically and by category.

Explicitly distinguish invitations from completed service activities.

## 11. Curriculum Vitae and Professional Résumé

Maintain two distinct, publicly shareable PDF documents.

- **Academic CV:** The primary document for faculty searches, academic research roles, and research collaborators. It covers teaching, academic research, publications, academic service, awards, education, and professional experience.
- **Industry Résumé:** A document for industry hiring teams and technical recruiters. It focuses on systems engineering, technical expertise, professional experience, and relevant research contributions. It excludes teaching experience.

Provide both downloads on the homepage and on a dedicated CV page. Use a filled primary button for the Academic CV and an outlined secondary button for the Industry Résumé. On the CV page, explain each document’s intended audience, display its own last updated date, and include a concise web CV summary.

Use these stable paths:

- `assets/pdf/Safdar_Jamil_Academic_CV.pdf`
- `assets/pdf/Safdar_Jamil_Industry_Resume.pdf`

Use the supplied PDFs without generating or modifying their contents. Omit a download link when its file is absent. Keep both links accessible on desktop and mobile. When a document is updated, replace it at the same path and update its revision date independently.

## 12. Contact Page

Include verified professional contact information:

- Professional email address.
- Institutional or company affiliation.
- General location.
- Google Scholar.
- LinkedIn.
- GitHub.
- ORCID.
- DBLP.

Include a concise statement welcoming research collaboration and academic and industrial research discussions.

Do not expose personal addresses, private telephone numbers, identification information, or non-public personal details.

Do not implement a contact form requiring an external backend unless explicitly requested.

## 13. Content Management Architecture

Separate structured data from page layouts.

A suggested repository structure is:

```text
safdarjamil95.github.io/
├── _config.yml
├── _bibliography/
│   └── papers.bib
├── _data/
│   ├── profile.yml
│   ├── news.yml
│   ├── experience.yml
│   ├── education.yml
│   ├── service.yml
│   ├── awards.yml
│   └── socials.yml
├── _includes/
├── _layouts/
├── _pages/
├── _projects/
├── _sass/
├── assets/
│   ├── css/
│   ├── js/
│   ├── img/
│   └── pdf/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── Gemfile
├── README.md
├── AGENTS.md
└── .gitignore
```

Adapt this structure to the selected framework and existing repository.

Avoid duplicating information across pages.

For example:

- Updating profile.yml should update shared profile information.
- Updating news.yml should update the homepage news section.
- Updating papers.bib should update publication listings.
- Updating experience.yml should update professional experience.
- Replacing either PDF and updating its own revision date should refresh its download without changing its URL.

Use consistent naming conventions and clearly document every content schema.

## 14. Responsive Design

Ensure the website works correctly on:

- Large desktop monitors.
- Standard laptop screens.
- Tablets.
- Android phones.
- iPhones.

Implement:

- Responsive navigation.
- Mobile-friendly profile layout.
- Readable publications on narrow screens.
- Flexible research project layouts.
- Responsive images.
- Accessible touch targets.
- No horizontal overflow.
- Consistent typography across screen sizes.

Test the website at representative viewport widths, including 360px, 768px, 1024px, and 1440px.

## 15. Accessibility

Follow WCAG 2.2 AA principles where applicable.

Requirements:

- Semantic HTML.
- Logical heading hierarchy.
- Alternative text for meaningful images.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Accessible interactive controls.
- Appropriate color contrast.
- Screen-reader-friendly publication filters.
- Reduced-motion support.
- Descriptive links.
- Accessible light and dark themes.

Do not rely solely on color to communicate important information.

## 16. Search Engine Optimization

Optimize the website for discoverability by academic search committees and research collaborators.

Implement:

- Unique page titles.
- Descriptive meta descriptions.
- Canonical URLs.
- Open Graph metadata.
- Social sharing previews.
- Sitemap.
- robots.txt.
- Semantic heading structure.
- Structured data using Schema.org where appropriate.
- Person and ScholarlyArticle metadata.
- Descriptive image filenames.
- Clean and stable URLs.

Target relevant search terms naturally, including:

- Safdar Jamil.
- Safdar Jamil computer systems researcher.
- Safdar Jamil MangoBoost.
- Safdar Jamil Sogang University.
- Storage systems research.
- Key-value databases.
- Data deduplication.
- High-performance storage systems.

Avoid keyword stuffing.

## 17. Performance

The website should be lightweight and fast.

Requirements:

- Minimize JavaScript dependencies.
- Optimize images.
- Use modern image formats where appropriate.
- Lazy-load non-critical images.
- Avoid unnecessary third-party scripts.
- Optimize CSS.
- Minimize layout shifts.
- Avoid render-blocking resources where possible.

Aim for Lighthouse scores above 90 for performance, accessibility, best practices, and SEO, while reporting actual measured results rather than claiming unverified scores.

## 18. GitHub Pages Deployment

Configure automated deployment using GitHub Actions.

Requirements:

- Automatically build the website after changes to the deployment branch.
- Validate the build before deployment.
- Prevent deployment when the build fails.
- Use the official GitHub Pages deployment mechanism where compatible.
- Apply least-privilege workflow permissions.
- Pin or otherwise securely manage workflow dependencies.
- Do not store credentials or secrets in the repository.

Document:

- Repository configuration.
- GitHub Pages settings.
- Build instructions.
- Deployment workflow.
- How to trigger deployments.
- Troubleshooting procedures.
- Optional custom domain setup.

Do not deploy or publish the initial website until I approve the implementation.

## 19. Local Development

Provide a reproducible local development environment.

Document:

- Required software.
- Dependency installation.
- Local build commands.
- Local development server commands.
- Production build commands.
- Content editing workflow.
- Publication update workflow.
- Troubleshooting common errors.

Support development on Windows, macOS, and Linux where feasible.

Include a suitable dependency lockfile.

## 20. Migration from Google Sites

Treat the existing Google Site as the legacy website.

Migration process:

1. Inventory the existing website content.
2. Extract verified professional and academic information.
3. Preserve all publication records.
4. Identify outdated or inconsistent information.
5. Reorganize content into the new website structure.
6. Verify external links.
7. Implement and test the new website.
8. Obtain my approval.
9. Publish the GitHub Pages website.
10. Prepare a relocation notice for the existing Google Site.

The relocation notice should contain:

"My academic and professional website has moved to a new address. Please visit my new website for the latest information about my research, publications, professional activities, and curriculum vitae."

New website address:

https://safdarjamil95.github.io

Do not modify or remove the existing Google Site automatically.

## 21. Testing and Quality Assurance

Before declaring the implementation complete, perform:

- Production build validation.
- Internal link validation.
- External link verification where network access is available.
- Responsive layout testing.
- Navigation testing.
- Publication search and filtering tests.
- BibTeX generation tests.
- Dark-mode testing.
- Keyboard accessibility testing.
- Academic CV and Industry Résumé download verification.
- Metadata validation.
- Image loading verification.
- Browser compatibility checks.
- GitHub Actions workflow validation.

Where possible, use automated testing tools such as Playwright, axe-core, Lighthouse, and HTML/link validators.

Record actual test results.

Clearly distinguish completed tests from tests that could not be performed in the available environment.

## 22. Documentation

Create a comprehensive README.md containing:

- Project overview.
- Technology stack.
- Repository structure.
- Local development instructions.
- Deployment instructions.
- Updating biography and contact information.
- Adding news.
- Adding publications.
- Adding research projects.
- Updating academic service.
- Updating the CV.
- Changing the website theme.
- Configuring a custom domain.
- Troubleshooting.

Additionally, create an AGENTS.md file containing persistent instructions for future coding agents.

The AGENTS.md should define:

- Project architecture.
- Coding conventions.
- Content management rules.
- Design principles.
- Publication formatting requirements.
- Build and testing commands.
- Privacy and confidentiality constraints.
- Requirements for preserving existing content.
- Rules for avoiding fabricated professional information.
- Deployment approval requirements.

## 23. Implementation Workflow

Implement the project incrementally.

### Phase 1: Repository and content audit

- Inspect the repository.
- Inspect the existing website where accessible.
- Inventory available content.
- Identify missing resources.
- Identify factual inconsistencies.
- Review framework options.
- Establish the implementation architecture.

### Phase 2: Design system

- Define typography.
- Define color variables.
- Implement light and dark themes.
- Establish responsive layout rules.
- Create reusable components.
- Implement global navigation and footer.

### Phase 3: Core pages

Implement:

- Homepage.
- Research page.
- Publications page.
- Experience page.
- Academic Service page.
- CV page.
- Contact page.

### Phase 4: Content migration

- Migrate existing verified content.
- Import publications into BibTeX.
- Populate professional experience.
- Add research projects.
- Add news and academic service.

### Phase 5: Functional enhancements

- Publication search and filters.
- BibTeX citation copying.
- Theme switching.
- Responsive navigation.
- SEO metadata.
- Accessible interaction patterns.

### Phase 6: Validation

- Build locally.
- Run available tests.
- Inspect representative page screenshots.
- Fix layout and functionality issues.
- Verify content consistency.

### Phase 7: Deployment preparation

- Configure GitHub Actions.
- Complete documentation.
- Prepare Google Sites relocation notice.
- Provide a final implementation report.
- Request approval before publishing.

## 24. Development Rules

Follow these rules throughout implementation:

1. Implement actual working code rather than merely describing an approach.
2. Inspect existing files before modifying them.
3. Preserve compatible existing work.
4. Prefer simple, maintainable solutions.
5. Keep content separate from presentation.
6. Do not fabricate academic or professional information.
7. Do not expose private or proprietary information.
8. Do not introduce unnecessary dependencies.
9. Do not overwrite supplied CVs, publication databases, or photographs without justification.
10. Use incremental, logically organized changes.
11. Avoid broken placeholder links in production.
12. Document missing information separately.
13. Preserve the upstream template's applicable license and attribution requirements.
14. Verify the build after substantive changes.
15. Do not publish without my approval.
16. When encountering a non-critical ambiguity, choose a reasonable default and document it instead of interrupting implementation unnecessarily.

## 25. Definition of Done

The initial implementation is complete when:

- All seven primary pages are implemented.
- The website has a consistent professional visual identity.
- Existing verified academic information has been migrated.
- Publications are generated automatically from BibTeX.
- Research projects have a coherent presentation.
- The website works on desktop and mobile devices.
- Light and dark modes work correctly.
- Navigation and publication filters are functional.
- Both document downloads work when their PDF files are supplied.
- SEO metadata is configured.
- The production build succeeds.
- Deployment configuration is complete.
- README.md and AGENTS.md are complete.
- Missing content and unresolved issues are documented.
- The website is ready for my review and subsequent deployment.

## 26. Final Deliverables

Provide:

1. Complete implemented website source code.
2. Organized content and configuration files.
3. BibTeX publication database.
4. GitHub Actions deployment workflow.
5. README.md.
6. AGENTS.md.
7. Content migration report.
8. Missing information checklist.
9. Testing and validation report.
10. Representative desktop and mobile previews.
11. Deployment instructions.
12. Google Sites relocation notice.

Begin by inspecting the existing repository and legacy website. Establish the implementation architecture, then proceed with the actual development.

Do not stop after providing a plan. Implement the website within the available environment.