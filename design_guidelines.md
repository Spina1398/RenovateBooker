# Home Renovation Appointment Booking Website - Design Guidelines

## Design Approach
**Reference-Based Approach** inspired by Airbnb's trust-building design patterns combined with service booking platforms like Calendly. Focus on credibility, visual portfolio showcase, and streamlined booking experience.

## Core Design Elements

### Typography
- **Primary Font**: Inter or DM Sans (Google Fonts)
- **Headings**: 
  - H1: 3.5rem (desktop) / 2.5rem (mobile), font-weight 700
  - H2: 2.5rem (desktop) / 2rem (mobile), font-weight 600
  - H3: 1.75rem, font-weight 600
- **Body**: 1rem, font-weight 400, line-height 1.6
- **Buttons/CTAs**: 1rem, font-weight 600, letter-spacing tight

### Layout System
Tailwind spacing units: **2, 4, 6, 8, 12, 16, 20, 24**
- Section padding: py-20 (desktop), py-12 (mobile)
- Component spacing: gap-8 for grids, gap-6 for cards
- Container max-width: max-w-7xl with px-6

### Page Structure (7 Sections)

**1. Hero Section (90vh)**
- Full-width background image showing stunning completed renovation
- Centered content overlay with backdrop-blur on button container
- Headline: "Transform Your Home with Expert Renovations"
- Subheading emphasizing trust/quality
- Primary CTA: "Schedule Free Consultation" (large, prominent)
- Trust indicators below: "Licensed & Insured • 500+ Projects • 5-Star Rated"

**2. Services Grid (3-column desktop, 1-column mobile)**
- Cards with renovation type icons (Heroicons - wrench, home, paint brush, etc.)
- Service name, brief description, "Learn More" link
- Services: Kitchen Remodeling, Bathroom Renovation, Home Additions, Flooring, Painting, General Repairs

**3. Portfolio Showcase**
- Masonry grid layout (2-column mobile, 3-column desktop)
- Before/After project images with overlay labels
- Hover state reveals project type and brief description
- "View Full Portfolio" CTA below grid

**4. Booking Section (2-column: Calendar + Form)**
Left column:
- Interactive calendar component showing available time slots
- Month/week view toggle
- Available slots highlighted, booked slots grayed out

Right column:
- Multi-step form feel with clear progress
- Fields: Name, Email, Phone, Address, Service Type (dropdown), Project Details (textarea), Preferred Date/Time
- Form validation with helpful error states
- "Request Appointment" primary button

**5. Why Choose Us (4-column stats grid)**
- Large numbers with supporting text
- "15+ Years Experience" • "500+ Happy Clients" • "Licensed & Insured" • "Free Estimates"
- Icons from Heroicons for each stat

**6. Testimonials (2-column grid)**
- Customer photo (circular), name, project type
- 5-star rating display
- Quote in larger text
- 4-6 testimonials total

**7. Footer (3-column desktop)**
- Contact information with office hours
- Quick links (Services, About, FAQs, Contact)
- Newsletter signup: "Get Renovation Tips & Updates"
- Social proof badges (Better Business Bureau, certifications)
- Social media icons

### Component Specifications

**Navigation**
- Fixed top, backdrop-blur background
- Logo left, navigation center, "Book Now" CTA right
- Mobile: Hamburger menu with slide-in drawer

**Buttons**
- Primary: Rounded-lg, px-8 py-3, bold text, shadow-lg
- Secondary: Outline style with rounded-lg
- On images: backdrop-blur-md background with white text

**Cards**
- Rounded-xl corners
- Subtle shadow (shadow-md), hover shadow-xl transition
- Padding: p-6 to p-8

**Forms**
- Input fields: rounded-lg, border, py-3 px-4
- Focus states with ring effect
- Labels above inputs, help text below
- Grouped related fields with spacing

**Calendar Component**
- Clean grid layout with clear day/date headers
- Time slots as clickable buttons (30-min intervals)
- Selected state clearly distinguished
- Disabled future dates beyond 3 months

### Images

**Required Images:**
1. **Hero Background**: High-quality completed renovation (modern kitchen or open-concept living space), professionally photographed with natural lighting
2. **Portfolio Grid** (6-8 images): Before/After pairs showing kitchen, bathroom, and other renovation projects
3. **Testimonial Photos** (4-6): Authentic client headshots, circular cropped
4. **Trust Badges**: Better Business Bureau, licensing certifications (footer)

### Animations
Minimal and purposeful:
- Smooth scroll behavior
- Card hover lift (translateY(-4px) + shadow transition)
- Button scale on click (scale-95)
- Form field focus ring expand
- NO complex scroll-triggered animations

### Accessibility
- Proper heading hierarchy (h1 → h2 → h3)
- Form labels with for attributes
- ARIA labels for icon-only buttons
- Keyboard navigation for calendar and forms
- Color contrast ratios meeting WCAG AA
- Focus indicators on all interactive elements

This design prioritizes trust-building through visual portfolio showcase while maintaining a streamlined booking flow that converts visitors into consultation appointments.