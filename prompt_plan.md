# **Project Blueprint Breakdown: Lami Ofi Portfolio**

## **Chunk 1: Foundation & Frontend Setup**

**Goal**: Establish the React + Vite project foundation and prepare the app shell for a fast, scalable portfolio build.

* **Vite + React Setup**: Initialize the application with a clean folder structure for components, sections, data, and assets.  
* **Tailwind Integration**: Configure Tailwind CSS with the project styling system and spacing rules.  
* **Base App Shell**: Setup the root layout, page container, and shared section spacing for a mobile-first single-page experience.

## **Chunk 2: Design System & Core UI**

**Goal**: Build the reusable component system that keeps the site visually consistent.

* **Design Tokens**: Configure colors, typography, border radius, shadows, and spacing based on the project specification and styling guide.  
* **Atomic Components**: Create Button, IconButton, Badge, Card, SectionHeader, and SurfacePanel components.  
* **Responsive Rules**: Implement mobile and desktop behavior for layout, interaction, and reusable spacing patterns.

## **Chunk 3: Hero, Navbar & About**

**Goal**: Build the opening experience and personal positioning sections.

* **Navbar**: Create a responsive top navigation with desktop links and a mobile burger menu.  
* **Hero Section**: Build the first-screen experience with headline, subheadline, portrait/media, and CTA buttons.  
* **About Section**: Create the two-column section that emphasizes engineering first and cinematic creativity second.

## **Chunk 4: Engineering Workspace**

**Goal**: Implement the main portfolio section that showcases technical credibility.

* **ProjectCard System**: Build large featured project cards with screenshot, description, tech tags, and actions.  
* **Projects Data**: Store project entries in a static JSON or typed data file for easy updates.  
* **Projects Section Layout**: Render the Engineering Workspace as the primary section of the site.

## **Chunk 5: Cinematic Content & Skills**

**Goal**: Present creator work without weakening performance or developer-first positioning.

* **SocialGrid**: Build a vertical-content-friendly grid for Reels, TikToks, or Shorts.  
* **SocialVideoCard**: Create thumbnail cards with optional hover preview behavior and modal or outbound link support.  
* **Skills Section**: Build grouped technical skills and content-creation skills using reusable cards or tags.

## **Chunk 6: Motion, SEO & Launch Polish**

**Goal**: Finish the experience with smooth interaction, metadata, accessibility, and production quality.

* **Framer Motion Integration**: Add subtle reveal animations and polished transitions.  
* **SEO & Metadata**: Configure page title, description, Open Graph tags, and keyword targeting for Lemi Bekele's developer identity.  
* **Performance Pass**: Optimize layout, images, and interactions for Lighthouse-friendly results across mobile and desktop.

# **Prompt Series**

**Prompt 1: Project Foundation**

Create the project scaffold:

1. Initialize a React app with Vite.  
2. Add Tailwind CSS and configure the content paths correctly.  
3. Create a clean `src` structure with folders for `components`, `sections`, `data`, `assets`, and `styles`.  
4. Build a base `App` layout with a centered container and section spacing.  
5. Test: Confirm the app runs locally and shows a minimal placeholder layout.

**Prompt 2: Tailwind Theme & Styling Tokens**

Implement the styling system:

1. Update Tailwind configuration with the project colors, typography, border radius, shadows, and spacing direction from the styling guide.  
2. Add global styles for body background, text color, font smoothing, and selection color.  
3. Configure utility classes or component primitives for shared section padding and max width.  
4. Test: Verify the app reflects the off-white background, dark text, and premium spacing system.

**Prompt 3: Atomic UI Components**

Build the reusable component layer:

1. Create `Button`, `IconButton`, `Badge`, `Card`, `SectionHeader`, and `SurfacePanel` components.  
2. Implement the padding, borders, radii, and hover states defined in `Styling.md`.  
3. Support primary and secondary button variants.  
4. Test: Render all components in a temporary preview section to confirm consistency.

**Prompt 4: Responsive Navbar**

Build the navigation system:

1. Create a `Navbar` component with brand name, desktop navigation links, and a mobile burger menu.  
2. Build a mobile menu panel with large tap targets and clean spacing.  
3. Add active and hover styling that matches the premium minimalist direction.  
4. Test: Verify the navbar works on mobile and desktop breakpoints without layout issues.

**Prompt 5: Hero Section**

Build the landing section:

1. Create the Hero section with the main headline: "Building scalable software solutions. Directing cinematic content."  
2. Add supporting copy, a primary CTA, and a secondary CTA.  
3. Add a portrait or placeholder media block styled to match the premium developer-first look.  
4. Test: Ensure mobile stacking and desktop side-by-side layout both feel balanced and polished.

**Prompt 6: About Section**

Build the personal narrative section:

1. Create an About section using a two-column layout on desktop and a single-column layout on mobile.  
2. Write copy that keeps the emphasis roughly 80% engineering and 20% cinematic content creation.  
3. Add supporting visual structure with a `SurfacePanel` or framed content block.  
4. Test: Confirm the section reads clearly and preserves hierarchy across screen sizes.

**Prompt 7: Engineering Workspace**

Build the main portfolio area:

1. Create a typed data file or JSON file containing project entries.  
2. Build a `ProjectCard` component with image, title, project type, description, tech tags, and action buttons.  
3. Create the Engineering Workspace section and render the projects from data.  
4. Test: Verify cards stack cleanly on mobile and feel spacious on desktop.

**Prompt 8: Cinematic Content Grid**

Build the creator showcase:

1. Create a social content data file for video thumbnails, platform names, and destination links.  
2. Build a `SocialVideoCard` component optimized for vertical media.  
3. Render a responsive `SocialGrid` with 2 columns on mobile and more columns on larger screens.  
4. Test: Confirm the section feels lightweight, polished, and does not overpower the engineering section.

**Prompt 9: Skills Section**

Build the skills display:

1. Create grouped skills data for Frontend, Backend, Tools/DevOps, and Content Creation.  
2. Build a `SkillItem` or grouped skill card component.  
3. Render the skills in a clean, readable responsive grid with consistent tag styling.  
4. Test: Verify the grouping is easy to scan and visually aligned with the rest of the site.

**Prompt 10: Motion & Micro-Interactions**

Polish the interaction layer:

1. Add Framer Motion to key sections for entrance reveals and subtle scroll-based presentation.  
2. Add premium hover behavior for cards, buttons, and media thumbnails.  
3. Keep all transitions within the subtle motion rules from the styling guide.  
4. Test: Ensure animations feel smooth, restrained, and do not harm usability.

**Prompt 11: SEO & Metadata**

Prepare the portfolio for discoverability:

1. Configure page metadata for "Lemi Bekele Software Engineer," "Fullstack Developer Ethiopia," and "React Developer."  
2. Add Open Graph and social sharing metadata.  
3. Ensure semantic headings and accessible landmark structure are in place.  
4. Test: Inspect the document head and confirm metadata is correctly applied.

**Prompt 12: Final Performance Pass**

Polish and launch:

1. Audit image sizes, spacing, and layout behavior across mobile and desktop.  
2. Replace placeholders with optimized assets and final data where available.  
3. Review accessibility, responsiveness, and consistency against `Project Specification.md` and `Styling.md`.  
4. Test: Run a production build and check that the site is ready for deployment with strong Lighthouse potential.
