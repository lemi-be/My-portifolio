# **Technical Specification: Lami Ofi Portfolio (Lemi Bekele)**

## **1\. Project Overview**

A high-performance personal portfolio for Lemi Bekele (Lami Ofi), designed primarily to showcase deep expertise in software engineering, while highlighting a strong secondary identity as a cinematic content creator on social media.

* **Brand Name:** Lami Ofi  
* **Core Identity:** Software Engineer \+ Cinematic Content Creator  
* **Primary Goal:** Professional lead generation for Dev roles (recruiters/clients), while using high-quality cinematic content to showcase creativity, brand building, and attention to detail.

## **2\. Design System & Brand Identity**

To maintain a clean, professional look that highlights your technical work without feeling sterile, we will use a **Minimalist Modern** aesthetic. The design will feel like a premium tech product.

### **2.1 Color Palette**

| Usage | Hex Code | Visual Description |
| ----- | ----- | ----- |
| **Background** | `#FAFAFA` | Off-white (clean, focused interface) |
| **Primary Text** | `#171717` | Near black (high readability) |
| **Accent** | `#3B82F6` | Tech Blue (trust/professionalism) or `#D4A373` for a warmer feel |
| **Surface** | `#FFFFFF` | Pure white for project cards/modals |

### **2.2 Typography**

* **Heading Font:** `Inter` or `Montserrat` (Bold, Sans-serif) \- weight 700+  
* **Body Font:** `Open Sans` or `Roboto` (Clean, Sans-serif) \- weight 400  
* **Accent Font:** `JetBrains Mono` (Monospace) \- used for tech tags and code snippets.

## **3\. Site Architecture (Single Page / Multi-Section)**

### **3.1 Hero Section (The Hook)**

* **Visual:** A clean, professional developer-focused portrait. Optional: A very subtle, high-quality cinematic b-roll loop playing at low opacity in the background.  
* **Copy:** "Building scalable software solutions. Directing cinematic content."  
* **CTA:** `[View Software Projects]` (Primary, solid button) and `[My Socials]` (Secondary, outline button).

### **3.2 About Section**

* **Format:** Two-column grid.  
* **Content:** 80% focused on your Computer Science background, problem-solving skills, and passion for clean code. 20% on how producing cinematic social media content has sharpened your eye for UI/UX, user engagement, and visual aesthetics.  
* **Key Message:** "I engineer robust backends and pixel-perfect frontends, backed by a creator's eye for engaging digital experiences."

### **3.3 Engineering Workspace (Core Focus \- The "Meat" of the Site)**

* **Component:** `ProjectCard` (Large, detailed cards)  
* **Fields:**  
  * Title & Project Type (e.g., Full-Stack SaaS, API, Web App)  
  * Image (High-quality App Screenshot/Dashboard)  
  * Description (Format: Problem \-\> Solution \-\> Impact)  
  * Tech Stack (Icons/Tags: React, Node.js, PostgreSQL, Tailwind, etc.)  
  * Actions: `[Live Demo]` `[GitHub Repo]`

### **3.4 Cinematic Content (Social Media Showcase)**

* **Component:** `SocialGrid` (Optimized for vertical/mobile-first content)  
* **Focus:** Instead of traditional heavy video hosting, this section curates your best Reels, TikToks, or YouTube Shorts.  
* **Interaction:** A clean grid of video thumbnails. Hovering plays a silent preview. Clicking either opens a fast, lightweight modal player or links directly to the post on Instagram/YouTube.  
* **Metrics (Optional):** Small badges showing views/likes to demonstrate your understanding of social algorithms and audience engagement.

### **3.5 Technical Skills**

* **Grouping:**  
  * **Frontend:** React, Tailwind CSS, JavaScript/TypeScript, Vite.  
  * **Backend:** Node.js, Express, PostgreSQL, RESTful APIs, Firebase.  
  * **Tools/DevOps:** Git, GitHub, Postman, Vercel.  
  * **Content Creation:** Cinematography, Premiere Pro, CapCut, Social Media Strategy.

## **4\. Technical Stack Requirements**

### **Frontend**

* **Framework:** React (Vite) for blazing-fast local dev and production builds.  
* **Styling:** Tailwind CSS (Utility classes for the minimal look).  
* **Animation:** Framer Motion (Smooth page transitions and scroll reveals).  
* **Icons:** Lucide-React (Minimalist line icons).

### **Backend / Data**

* **CMS/Storage:** \* **(Simple & Fast):** Static JSON file (hardcoded dev projects and social links).  
* **Video Hosting:** Use official embed widgets (Instagram/TikTok/YouTube) or lightweight compressed MP4s on AWS S3/Cloudinary for hover-previews to ensure the site stays lightning fast.

## **5\. Performance & SEO Goals**

* **Lighthouse Score:** 95+ across Performance, Accessibility, and SEO (Crucial for a Dev portfolio).  
* **Mobile First:** Navigation must use a burger menu on mobile devices. Vertical video content must look native on phones.  
* **SEO:** Metadata optimized for "Lemi Bekele Software Engineer," "Fullstack Developer Ethiopia," "React Developer."  
* 