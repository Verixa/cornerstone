# Cornerstone Website Requirements

## Project Overview
- **Organization**: Cornerstone Institute of Canada (Non-Profit)
- **Project Type**: Website
- **Status**: Prototype Phase - Three design options created
- **Date**: February 1, 2026
- **Last Updated**: February 1, 2026

## Purpose & Mission

**Mission**: The Cornerstone Institute equips the Canadian church to thrive in this age of persecution.

**Core Purpose**: 
The Institute addresses the escalating loss of religious freedoms in Canada through a three-pronged approach:

1. **Equip Believers**: Ground Canadian Christians in their faith and empower them to respond publicly and confidently to contemporary issues (abortion, LGBTQ issues, euthanasia, biblical reliability). Create a Christian civics course and develop tools/resources including a comprehensive app.

2. **Educate the Public**: Restore Christian voices to public conversations through media engagement, training with reporters and social media influencers, and local church conversation training. Special focus on equipping the next generation through youth events and targeted training.

3. **Engage Political Leaders**: Coordinate with elected officials who share our values, connect persecuted Christians to political leaders, and engage political fence-sitters by demonstrating how a biblical worldview is foundational to Canadian flourishing.

**The Problem**: Canadian governments are forcing Christians to compromise their conscience through federal bans on Christian counseling, discrimination against pro-life medical staff, internet censorship, and local bans on religious expression.

**The Vision**: Help the church thrive despite persecution by preparing believers to stand firm in their faith and participate in the public conversation, following the example of the first-century church.

## Target Audience
<!-- Who will be visiting this website? -->
- **Donors**: Christians and individuals/organizations concerned about religious freedom in Canada
- **Partner Organizations**: Groups working on religious freedom and Christian advocacy
- **Members of Parliament**: Elected officials and political leaders who share our values or are open to dialogue
- **Churches**: Local congregations seeking resources, training, and support
- **Individual Believers**: Christians looking to be equipped and educated on civic engagement
- **General Public**: Canadians interested in understanding Christian perspectives on religious freedom 

## Core Objectives
<!-- What should this website accomplish? -->
1. Raise awareness about the Cornerstone Institute of Canada and its mission
2. Provide information about the organization's vision and three-pronged approach
3. Facilitate donations through CanadaHelps integration
4. Enable easy contact for inquiries and partnership opportunities 

## Key Features & Functionality

### Essential Features
<!-- Must-have features for launch -->
- [ ] **Top Navigation Bar**: Sticky/fixed header across all viewport sizes
  - Left: Cornerstone Institute logo (clickable, scrolls to top)
  - Right: Navigation menu items (anchor links) + Donate Now button
  - Menu items: About, Mission, Support, Contact (or similar based on sections)
  - Mobile: Hamburger menu for navigation items, Donate button remains visible
- [ ] **Single-Page Layout**: All content on one scrollable page with smooth scrolling
- [ ] **Hero Section**: Clear presentation of mission and vision at top
- [ ] **About/Mission Section**: Explain the organization's purpose and three strategies (Equip, Educate, Engage)
- [ ] **Donate Now Button**: Prominent call-to-action linking to CanadaHelps
  - Link: https://www.canadahelps.org/en/charities/cornerstone-institute-of-canada/
  - Should appear in navigation bar and support section
- [ ] **Contact Section**: Contact form at bottom of page
- [ ] **Responsive Design**: Mobile-friendly layout with hamburger menu for mobile navigation 

### Desired Features
<!-- Nice-to-have features for future phases -->
- [ ] **Resources Section**: Christian civics courses and educational materials
- [ ] **Events Calendar**: Upcoming training sessions and youth events
- [ ] **Blog/News**: Updates on religious freedom issues in Canada
- [ ] **Partner Portal**: Login area for monthly financial partners
- [ ] **App Integration**: Link to the future one-stop Christian resource app
- [ ] **Media Center**: Press releases and media resources
- [ ] **Newsletter Signup**: Email list management 

## Content Requirements

**Source Material**: All website text content should be taken from [WebsiteWriteup.md](WebsiteWriteup.md) as-is, without modification.

**Site Structure**: Single-page website with scrolling navigation. All links point to anchor sections on the same page.

**Hero Statement**:
- Main Headline: "Defending religious freedom in Canada"
- Subheadline: "Equipping Christians. Engaging officials. Educating the public."

### Sections (Anchor Links)
<!-- Single page divided into sections -->
- Hero/Home (top of page)
- About/Mission (What is the Cornerstone Institute?)
- Vision/Strategy (How can the church thrive? - The 3 ways)
- Support/Donate (Call to action with CanadaHelps link)
- Contact (Contact form)

**Note**: Additional pages or sections may be added in future phases. 

### Content Types
<!-- What types of content will be published? -->
- 
- 
- 

## Design Prototypes Created

Three complete design options have been created for review and selection:

### Option 1 - Modern & Bold
**Location**: `/prototypes/option-1/`
- Centered content with clear sections
- Strong typography using Inter font family
- Clean card-based design for the 3 strategies
- Navy gradient hero with prominent CTAs
- Professional and trustworthy aesthetic

### Option 2 - Visual & Dynamic
**Location**: `/prototypes/option-2/`
- Full-width sections with alternating layouts
- Bold color blocks and visual elements
- Montserrat (headings) / Open Sans (body) fonts
- Dark navy navigation bar
- Energetic with larger visual impact
- Alternating content layouts for visual interest

### Option 3 - Minimal & Elegant
**Location**: `/prototypes/option-3/`
- Spacious with generous whitespace
- Refined serif typography (Playfair Display)
- Clean numbered strategy sections (01, 02, 03)
- Minimalist borders and subtle animations
- Sophisticated and elegant aesthetic

**All prototypes include:**
- ✅ Sticky navigation with logo and menu
- ✅ Donate button in nav and throughout page
- ✅ Mobile responsive with hamburger menu
- ✅ Smooth scrolling between sections
- ✅ All content from WebsiteWriteup.md
- ✅ Extracted color scheme applied
- ✅ Contact form (placeholder - needs backend integration)

**Next Step**: Review prototypes and select preferred design direction

## Design Preferences

### Visual Style
**Status**: Three design options created - awaiting selection
- Option 1: Modern & Bold (professional, trustworthy)
- Option 2: Visual & Dynamic (energetic, impactful)
- Option 3: Minimal & Elegant (sophisticated, refined)

### Branding
- **Colors**: ✅ EXTRACTED FROM LOGOS
  - Primary: #062133 (Dark Navy Blue) - dominant color in logos
  - Accent: #d40000 (Bright Red) - highlight color in logos
  - Supporting: #00202e (Deep Navy) - darker variation
  - Background: #FFFFFF (White)
  - Text: #1a1a1a (Near Black)
  - Light Gray: #f5f5f5 (for sections/backgrounds)
- **Fonts**: 
  - Option 1: Inter (sans-serif)
  - Option 2: Montserrat (headings), Open Sans (body)
  - Option 3: Playfair Display (serif headings), Source Sans 3 (body)
  - Decision pending design selection
- **Logo**: ✅ Located in `/assets/logos/` 
  - horizontal-1.png (navy on white)
  - horizontal-2.png (white on navy)
  - vertical-1.png (navy on white)
  - vertical-2.png (white on navy)
- **Imagery**: TBD - May add hero background images in future iteration 

### Accessibility
<!-- Accessibility requirements and standards -->
- 

## Project Structure

### Current Structure (As of Feb 1, 2026)
```
cornerstone/
├── assets/
│   └── logos/           # Organization logos (4 variations)
│       ├── horizontal-1.png
│       ├── horizontal-2.png
│       ├── vertical-1.png
│       └── vertical-2.png
├── prototypes/          # Three design options for review
│   ├── option-1/        # Modern & Bold design
│   │   ├── index.html
│   │   ├── css/styles.css
│   │   └── js/main.js
│   ├── option-2/        # Visual & Dynamic design
│   │   ├── index.html
│   │   ├── css/styles.css
│   │   └── js/main.js
│   └── option-3/        # Minimal & Elegant design
│       ├── index.html
│       ├── css/styles.css
│       └── js/main.js
├── REQUIREMENTS.md      # This file
├── WebsiteWriteup.md    # Source content for website
└── extract_colors.py    # Utility script used to extract colors from logos
```

### Final Structure (After design selection)
```
cornerstone/
├── assets/
│   ├── logos/           # Organization logos and branding
│   ├── images/          # General images and photos
│   ├── icons/           # Icons and small graphics
│   └── documents/       # PDFs, downloads, etc.
├── css/                 # Stylesheets
│   └── styles.css
├── js/                  # JavaScript files
│   └── main.js         # Smooth scrolling, form handling
├── index.html           # Main single-page website
└── README.md            # Project readme
```

### Alternative Structures
<!-- Adjust based on chosen platform/framework -->
- **For static site generators**: May use `src/`, `public/`, `content/` structure
- **For CMS platforms**: Follow platform-specific conventions
- **For frameworks**: Follow framework best practices (e.g., Next.js, React, etc.)
- **Note**: Current structure optimized for simple single-page HTML/CSS/JS site

## Technical Considerations

### Hosting Options
**Primary Options**:
1. **GitHub Pages** (Free, simple deployment from repository)
2. **Azure Static Web Apps** (Free tier available, Azure integration)

**Requirements**:
- Custom domain support
- HTTPS enabled
- Simple deployment process
- Reliable uptime for non-profit use

**Decision**: To be determined based on specific needs and preferences 

### Platform/Technology
**Approach**: Plain HTML/CSS/JavaScript (no build process, AI-generated code)

**Technology Stack**:
- **HTML5**: Semantic markup for single-page structure
- **CSS Framework**: Tailwind CSS (via CDN - no build step required)
- **JavaScript**: Vanilla JavaScript (modern ES6+, no frameworks)
- **Icons**: Font Awesome (via CDN)
- **Fonts**: Google Fonts
- **Version Control**: Git

### Integrations
<!-- Third-party services or tools needed -->
- **Donation Platform**: CanadaHelps
  - Link: https://www.canadahelps.org/en/charities/cornerstone-institute-of-canada/
- **Contact Form Service**: TBD (Options: Formspree, Web3Forms, or hosting-specific solution)
- **Analytics**: TBD (Recommended: Google Analytics or similar)
- **Email Service**: TBD (for contact form notifications) 

### Performance Requirements
- Page load time: 
- Mobile responsiveness: Required
- Browser support: 

## Budget & Timeline

### Budget
- Development: 
- Hosting: 
- Maintenance: 

### Timeline
- Launch target date: TBD
- Key milestones:
  - [x] Requirements drafted
  - [x] Technology stack selected
  - [x] Color scheme extracted from logos
  - [x] Three design prototypes created
  - [ ] Design option selected
  - [ ] Final design refinements
  - [ ] Contact form backend integration
  - [ ] Content review and approval
  - [ ] Testing completed
  - [ ] Hosting platform selected and configured
  - [ ] Launch

## Maintenance & Support
<!-- How will the site be maintained after launch? -->
- Content updates: 
- Technical support: 
- Frequency of updates: 

## Success Metrics
<!-- How will you measure the website's success? -->
- 
- 
- 

## Notes & Questions

### Completed Work (Feb 1, 2026)
- ✅ Color scheme scientifically extracted from logo files using Python/Pillow
- ✅ Three complete, functional design prototypes created
- ✅ All content from WebsiteWriteup.md integrated into prototypes
- ✅ Technology stack finalized (Tailwind CSS, Vanilla JS, Font Awesome, Google Fonts)
- ✅ Mobile-responsive layouts implemented in all prototypes

### Pending Decisions
- [ ] Select preferred design option (1, 2, or 3)
- [ ] Choose contact form service (Formspree, Web3Forms, or Azure Static Web Apps built-in)
- [ ] Decide on hosting platform (GitHub Pages vs Azure Static Web Apps)
- [ ] Determine if hero section needs background image
- [ ] Review and approve final content
- [ ] Set up analytics (Google Analytics or alternative)

### Open Questions
- Footer content: Social media links needed?
- Privacy policy page required?
- Additional images needed beyond logos?
- Domain name decided? 
