# Styling

This document defines the visual rules for the Lami Ofi portfolio and will be used as the styling guide during development. It is based on the direction in [Project Specification.md](C:\Users\User\Desktop\porti\Project Specification.md).

## 1. Visual Direction

- Design language: Minimalist Modern
- Overall feel: premium tech product, clean, sharp, intentional
- Primary identity: software engineer
- Secondary identity: cinematic content creator
- Layout priority: content clarity, fast scanning, strong hierarchy, mobile-first

## 2. Core Style Tokens

### Colors

- Background: `#FAFAFA`
- Surface: `#FFFFFF`
- Primary text: `#171717`
- Secondary text: `#525252`
- Subtle text: `#737373`
- Border: `#E5E5E5`
- Border strong: `#D4D4D4`
- Accent: `#3B82F6`
- Accent hover: `#2563EB`
- Accent soft: `#DBEAFE`
- Optional warm accent: `#D4A373`
- Shadow tint: `rgba(23, 23, 23, 0.08)`

### Typography

- Heading font: `Inter`, fallback `Montserrat`, sans-serif
- Body font: `Open Sans`, fallback `Roboto`, sans-serif
- Accent/tech font: `JetBrains Mono`, monospace

### Radius Scale

- `radius-sm`: `8px`
- `radius-md`: `12px`
- `radius-lg`: `16px`
- `radius-xl`: `24px`
- `radius-pill`: `9999px`

### Border Rules

- Default border: `1px solid #E5E5E5`
- Strong border: `1px solid #D4D4D4`
- Accent border: `1px solid #3B82F6`

### Shadow Rules

- Default shadow: `0 8px 24px rgba(23, 23, 23, 0.06)`
- Hover shadow: `0 14px 32px rgba(23, 23, 23, 0.10)`
- Elevated shadow: `0 18px 40px rgba(23, 23, 23, 0.12)`

### Spacing Scale

- `space-1`: `4px`
- `space-2`: `8px`
- `space-3`: `12px`
- `space-4`: `16px`
- `space-5`: `20px`
- `space-6`: `24px`
- `space-8`: `32px`
- `space-10`: `40px`
- `space-12`: `48px`
- `space-16`: `64px`
- `space-20`: `80px`

## 3. Layout Rules

### Page Container

- Mobile width: `100%`
- Mobile horizontal padding: `16px`
- Tablet horizontal padding: `24px`
- Desktop max width: `1200px`
- Desktop horizontal padding: `32px`
- Section vertical spacing on mobile: `64px`
- Section vertical spacing on desktop: `96px`

### Grid Behavior

- Mobile: single-column by default
- Tablet: 2-column where content benefits from comparison
- Desktop: 2 to 3 columns depending on section density
- Project cards: 1 column mobile, 2 columns desktop if content count allows
- Social grid: 2 columns mobile, 3 columns tablet, 4 columns desktop

## 4. Atomic Components

### Button

Purpose: primary and secondary actions such as `View Software Projects`, `My Socials`, `Live Demo`, and `GitHub Repo`.

- Padding:
  - Mobile: `12px 18px`
  - Desktop: `14px 22px`
- Border:
  - Primary: `1px solid #3B82F6`
  - Secondary: `1px solid #D4D4D4`
- Border-radius: `9999px`
- Hover state:
  - Primary: background changes from `#3B82F6` to `#2563EB`, slight lift with `translateY(-1px)`, hover shadow
  - Secondary: border changes to `#3B82F6`, text changes to `#3B82F6`, background becomes `#F8FAFC`
- Mobile look:
  - Full-width when used in stacked CTA groups
  - Minimum height `44px` for thumb-friendly tapping
- Desktop look:
  - Auto width
  - Buttons can sit inline with `12px` gap

### Icon Button

Purpose: compact actions like menu toggle, social icons, and modal close.

- Padding: `10px`
- Border: `1px solid #E5E5E5`
- Border-radius: `12px`
- Hover state:
  - Background becomes `#F5F5F5`
  - Border changes to `#D4D4D4`
- Mobile look:
  - Minimum size `44px x 44px`
- Desktop look:
  - `40px x 40px` is acceptable for mouse interaction

### Input

Purpose: future-ready form fields for contact or newsletter sections.

- Padding:
  - Mobile: `12px 14px`
  - Desktop: `14px 16px`
- Border: `1px solid #D4D4D4`
- Border-radius: `12px`
- Hover state:
  - Border changes to `#A3A3A3`
- Focus state:
  - Border becomes `#3B82F6`
  - Ring: `0 0 0 4px rgba(59, 130, 246, 0.12)`
- Mobile look:
  - Full width
  - Taller touch-friendly input
- Desktop look:
  - Full width in form layout
  - Can sit in 2-column form grids

### Textarea

Purpose: longer message content.

- Padding: `14px 16px`
- Border: `1px solid #D4D4D4`
- Border-radius: `16px`
- Hover state:
  - Border changes to `#A3A3A3`
- Focus state:
  - Same as `Input`
- Mobile look:
  - Minimum height `140px`
- Desktop look:
  - Minimum height `160px`

### Select

Purpose: optional filtering or future content categorization.

- Padding: `12px 40px 12px 14px`
- Border: `1px solid #D4D4D4`
- Border-radius: `12px`
- Hover state:
  - Border changes to `#A3A3A3`
  - Background becomes `#FCFCFC`
- Mobile look:
  - Full width
- Desktop look:
  - Auto width or grid-aligned width

### Badge / Tag

Purpose: tech stack pills, project types, metrics, and content labels.

- Padding:
  - Small badge: `6px 10px`
  - Standard badge: `8px 12px`
- Border:
  - Default: `1px solid #E5E5E5`
  - Accent version: `1px solid #BFDBFE`
- Border-radius: `9999px`
- Hover state:
  - Default: background becomes `#F5F5F5`
  - Accent: background becomes `#DBEAFE`
- Mobile look:
  - Wrap to multiple lines with `8px` gap
- Desktop look:
  - Dense horizontal grouping is acceptable

### Card

Purpose: shared base for project cards, skill cards, content cards, and stat blocks.

- Padding:
  - Mobile: `20px`
  - Desktop: `24px`
- Border: `1px solid #E5E5E5`
- Border-radius: `24px`
- Hover state:
  - Border changes to `#D4D4D4`
  - Shadow increases to hover shadow
  - Lift with `translateY(-2px)`
- Mobile look:
  - Full width
  - Clean stacked layout
- Desktop look:
  - Slightly more spacious
  - Hover elevation becomes part of the premium feel

### Project Card

Purpose: main portfolio component in the Engineering Workspace section.

- Padding:
  - Mobile: `20px`
  - Desktop: `24px`
- Border: `1px solid #E5E5E5`
- Border-radius: `24px`
- Hover state:
  - Shadow increases
  - Screenshot area subtly scales to `1.02`
  - Border shifts to `#D4D4D4`
- Mobile look:
  - Image on top, content stacked below
  - CTA buttons stacked if space is tight
- Desktop look:
  - Larger screenshot presence
  - CTA buttons inline
  - More breathing room between title, description, and tags

### Social Video Card

Purpose: thumbnail for Reels, TikToks, and Shorts.

- Padding: `0`
- Border: `1px solid #E5E5E5`
- Border-radius: `24px`
- Hover state:
  - Thumbnail dark overlay fades slightly
  - Play indicator becomes more visible
  - Card lifts with hover shadow
- Mobile look:
  - Tall portrait ratio, optimized for vertical content
  - Edge-to-edge thumbnail inside card
- Desktop look:
  - Same portrait ratio
  - Hover preview is enabled

### Navbar

Purpose: persistent top navigation with logo, section links, and mobile menu trigger.

- Padding:
  - Mobile: `14px 16px`
  - Desktop: `18px 32px`
- Border:
  - Bottom border `1px solid rgba(229, 229, 229, 0.8)`
- Border-radius:
  - `0` if full-width sticky header
  - `20px` if using floating contained nav on desktop
- Hover state:
  - Nav links shift text color from `#525252` to `#171717`
  - Underline bar or soft accent indicator appears
- Mobile look:
  - Logo left, burger menu right
  - Menu opens as full-width panel or sheet
- Desktop look:
  - Inline navigation
  - Optional contained floating bar with backdrop blur

### Mobile Menu Panel

Purpose: slide-down or slide-in navigation on small screens.

- Padding: `20px`
- Border: `1px solid #E5E5E5`
- Border-radius: `20px`
- Hover state:
  - Menu items use soft highlight on hover/tap
- Mobile look:
  - Full-width dropdown below navbar
  - Large tap targets with `12px 14px` link padding
- Desktop look:
  - Not used

### Section Header

Purpose: reusable heading block for About, Projects, Content, and Skills.

- Padding: `0`
- Border: none
- Border-radius: none
- Hover state: none
- Mobile look:
  - Title, then supporting text beneath
  - Left-aligned
- Desktop look:
  - Can become 2-column with title on left and paragraph on right

### Avatar / Portrait Frame

Purpose: hero portrait or personal image display.

- Padding: `0`
- Border: `1px solid #E5E5E5`
- Border-radius: `24px`
- Hover state:
  - None in hero by default
  - Optional subtle image scale on desktop
- Mobile look:
  - Full-width image block
- Desktop look:
  - Larger framed portrait with more whitespace around it

### Divider

Purpose: subtle separation between major content blocks.

- Padding: `0`
- Border:
  - Top border `1px solid #EAEAEA`
- Border-radius: none
- Hover state: none
- Mobile look:
  - Full width inside content container
- Desktop look:
  - Same behavior

### Skill Item

Purpose: grouped skill display under Frontend, Backend, Tools/DevOps, and Content Creation.

- Padding: `14px 16px`
- Border: `1px solid #E5E5E5`
- Border-radius: `16px`
- Hover state:
  - Background becomes `#FAFAFA`
  - Border changes to `#D4D4D4`
- Mobile look:
  - Stack in single column or 2-column compact grid
- Desktop look:
  - Neat multi-column grid with even spacing

### Stat Badge

Purpose: optional view counts, likes, project metrics, or years of experience.

- Padding: `8px 12px`
- Border: `1px solid #E5E5E5`
- Border-radius: `9999px`
- Hover state:
  - Background becomes `#F5F5F5`
- Mobile look:
  - Small and compact, wraps under card content
- Desktop look:
  - Can overlay media corners if contrast remains accessible

### Modal

Purpose: lightweight player or focused content display for social posts and project previews.

- Padding:
  - Mobile: `16px`
  - Desktop: `24px`
- Border: `1px solid #E5E5E5`
- Border-radius:
  - Mobile: `20px`
  - Desktop: `24px`
- Hover state:
  - None on container
- Mobile look:
  - Nearly full-screen with safe margins
- Desktop look:
  - Centered panel with generous whitespace and elevated shadow

### Surface Panel

Purpose: supporting informational blocks like intro text, quote blocks, or contact panels.

- Padding:
  - Mobile: `18px`
  - Desktop: `24px`
- Border: `1px solid #E5E5E5`
- Border-radius: `20px`
- Hover state:
  - Usually none
  - Optional background shift to `#FCFCFC`
- Mobile look:
  - Reads like a soft content block
- Desktop look:
  - Useful for balancing two-column sections

## 5. Molecules and Section-Level Patterns

### Hero CTA Group

- Mobile:
  - Stack buttons vertically
  - Gap `12px`
  - Full-width buttons
- Desktop:
  - Horizontal row
  - Gap `16px`
  - Auto-width buttons

### About Two-Column Layout

- Mobile:
  - Single column
  - Portrait/image first or text first depending on story flow
- Desktop:
  - 2 columns
  - One side for narrative, one side for supporting portrait or creator angle

### Project Card Content Stack

- Title
- Project type badge
- Screenshot
- Problem -> Solution -> Impact summary
- Tech tags
- CTA row

Mobile:
- Vertical flow with clear spacing

Desktop:
- Larger screenshot and more compact CTA row

### Social Grid

- Mobile:
  - 2 columns
  - Tight but clean gaps of `12px`
- Desktop:
  - 4 columns
  - Gaps of `16px` to `20px`

## 6. Responsive Look and Feel

### Mobile Experience

- Visual priority: speed, clarity, thumb-friendly actions
- Navigation: burger menu only
- Layout: single column first
- Buttons: large, full-width where needed
- Cards: stacked, spacious, readable
- Video content: portrait-first and native-feeling
- Typography: strong but not oversized

What it should feel like:
- polished
- fast
- lightweight
- easy to scan in under 10 seconds

### Desktop Experience

- Visual priority: premium presentation and stronger composition
- Navigation: inline menu with clean spacing
- Layout: wider grid systems and more negative space
- Cards: more hover feedback and editorial composition
- Media: screenshots and portrait assets feel more cinematic
- Motion: subtle reveals and hover interactions, never flashy

What it should feel like:
- credible
- modern
- high-skill
- intentional

## 7. Interaction Rules

- Use transitions between `180ms` and `250ms`
- Prefer `ease-out` for hover and reveal transitions
- Avoid aggressive scaling or bounce effects
- Hover effects should be subtle and premium
- Focus states must always be visible for accessibility
- On touch devices, hover-only behavior must degrade gracefully

## 8. Development Guidance

- Build mobile-first, then enhance for tablet and desktop
- Reuse the same base `Card`, `Button`, `Badge`, and `SectionHeader` styles across the site
- Keep border radii consistent across related components
- Use blue as the primary accent unless a deliberate warm-accent variation is introduced later
- Avoid visual clutter, oversized shadows, and inconsistent spacing
- Every new UI element should map back to one of the atomic components in this document before custom styling is introduced

## 9. Initial Component Set for Implementation

The first version of the site should be built from these reusable components:

- `Navbar`
- `Button`
- `IconButton`
- `Card`
- `ProjectCard`
- `SocialVideoCard`
- `Badge`
- `SectionHeader`
- `SkillItem`
- `Modal`
- `SurfacePanel`
- `Divider`

This document is the styling baseline for the website and should be treated as the source of truth for component consistency during development.
