# Damroc International Website Design Guidelines

## Design Approach

**Selected Approach:** Hybrid Reference-Based
Drawing inspiration from professional agricultural export platforms (Fair Trade companies, specialty coffee exporters) combined with modern B2B credibility patterns. The design balances product showcase with corporate professionalism to appeal to international buyers and local partners.

**Key Principles:**
1. **Trust & Credibility First** - Professional, clean layouts that inspire confidence in B2B relationships
2. **Product Prominence** - Agricultural products (coffee, cereals, sugar) showcased with pride
3. **Information Clarity** - Complex service offerings presented in digestible, scannable formats
4. **Cultural Authenticity** - Kenyan agricultural heritage subtly woven into design language

## Typography

**Font Families:**
- Headings: Inter (700, 600) - Modern, professional, excellent readability
- Body: Inter (400, 500) - Consistent family for cohesive feel
- Accents: DM Serif Display for select hero headlines - adds warmth and agricultural heritage touch

**Hierarchy:**
- H1: text-5xl lg:text-6xl font-bold - Hero statements
- H2: text-3xl lg:text-4xl font-semibold - Section headers
- H3: text-xl lg:text-2xl font-semibold - Subsections
- Body Large: text-lg - Introductory paragraphs
- Body: text-base - Standard content
- Small: text-sm - Captions, metadata

## Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component spacing: gap-6, gap-8
- Section padding: py-16 lg:py-24, py-20 lg:py-32 for major sections
- Container margins: px-4 md:px-6 lg:px-8
- Card/component padding: p-6, p-8

**Grid System:**
- Container: max-w-7xl mx-auto for most sections
- Content-heavy areas: max-w-6xl
- Text content: max-w-prose for readability
- Multi-column: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for features/products

## Component Library

### Navigation
- Fixed header with transparent-to-solid transition on scroll
- Logo left-aligned, navigation center/right
- Mobile: hamburger menu with full-screen overlay
- Include: Home, About, Products, Services, Contact
- Add subtle bottom border on scroll

### Hero Section
- Full-width immersive hero (min-h-[600px] lg:min-h-[700px])
- **Large hero image**: High-quality agricultural imagery (coffee plantation, farm workers, harvest scenes)
- Overlay gradient for text legibility
- Headline + supporting text + dual CTAs (primary: "Explore Products", secondary: "Contact Us")
- CTAs with backdrop-blur-md bg-white/20 treatment over images
- Optional: Animated stats ticker below hero (clients served, countries exported to, years experience)

### Content Sections

**About Section:**
- Two-column layout: Company story (left), Mission/Vision cards (right)
- Vision/Mission in distinct card components with subtle borders
- Core values as icon-free list with bold headings

**Products Showcase:**
- Three-column grid for main products (Coffee, Sugar, Cereals)
- Large product images with overlay titles
- Hover state: Slight scale + overlay intensification
- Each card links to detailed product information

**Services Grid:**
- Four-column grid collapsing to 2 on tablet, 1 on mobile
- Cards for: Farm Advisory, Sourcing Solutions, Import/Export, Compliance
- Icon-title-description format with generous padding
- Light border, subtle shadow on hover

**Sourcing Solutions Section:**
- Alternating image-text layout
- Left-right alternation for visual rhythm
- Includes: Advisory Services, Compliance Certifications, Supply Chain
- Images showing farms, logistics, quality control

**Company Credentials:**
- Stats section with 4-column layout
- Large numbers with descriptive text below
- Metrics: Years in business, Export countries, Product varieties, Happy clients

**Contact Section:**
- Two-column split (60/40)
- Left: Contact form (Name, Email, Phone, Message, Product Interest dropdown)
- Right: Company details, office hours, map placeholder
- Include all provided contact information prominently

### Footer
- Three-column layout: Company info, Quick links, Contact details
- Newsletter signup bar above footer
- Social media icons (LinkedIn, Facebook, WhatsApp)
- Copyright and certifications/compliance badges

## Images

**Hero Image:**
- Placement: Full-width background for hero section
- Content: Expansive coffee plantation or harvest scene with workers, golden hour lighting preferred
- Treatment: Subtle darkening overlay (bg-black/40) for text contrast

**Product Images:**
- High-quality photos of coffee beans, sugar, cereals in sacks or presentation
- Authentic farm settings, not stock photography feel
- Consistent aspect ratio (3:2) across product cards

**Services/About Images:**
- Farm advisory: Agronomist with farmer in field
- Sourcing: Warehouse or logistics scene
- Export: Shipping containers or port scenes
- About: Team photo or office environment

**Supporting Images:**
- Quality control/inspection scenes
- Certifications/compliance documentation
- Farm-to-export journey visuals

## Interactions & Animations

**Minimal Animation Strategy:**
- Smooth scroll behavior (scroll-smooth)
- Fade-in-up on scroll for section reveals (intersection observer)
- Card hover: subtle shadow increase, slight y-axis lift (transform: translateY(-4px))
- Button hover: slight opacity change only
- **No** complex scroll-triggered animations
- **No** parallax effects

## Accessibility
- Maintain WCAG AA contrast ratios throughout
- All form inputs with proper labels and aria-attributes
- Focus states visible on all interactive elements (ring-2 ring-offset-2)
- Alt text for all images describing content meaningfully
- Semantic HTML structure (header, nav, main, section, footer)

## Responsive Behavior
- Mobile-first approach
- Breakpoints: sm: 640px, md: 768px, lg: 1024px, xl: 1280px
- Navigation collapses to hamburger below md:
- Grids collapse: 3-col → 2-col → 1-col at breakpoints
- Hero text sizing reduces proportionally
- Padding/spacing scales down (py-16 → py-12 on mobile)