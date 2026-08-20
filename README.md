# Indian Art Through Time — Interactive Digital Timeline

An interactive educational prototype that visually represents the development of Indian art history across eight major historical periods, from the Indus Valley Civilization (c. 2500 BCE) to Modern Indian Art (20th century).

## 🎯 Project Purpose

This interactive timeline is designed as an educational visualization of Indian art history. It connects important artworks and artifacts with the historical periods in which they emerged, allowing learners to explore art through time.

Built as a college assignment prototype, it demonstrates:
- Interactive data visualization (timeline)
- Dynamic content filtering and search
- Modal-based detail views
- Responsive, accessible web design
- Premium museum-inspired UI/UX

## ✨ Features

### Core Interactions
- **Interactive Timeline** — Click any period to explore its artifacts and historical context
- **Dynamic Search** — Search across artifact names, periods, mediums, and locations
- **Period Filtering** — Filter artifacts by historical period using pill buttons
- **Artifact Detail Modal** — Click "Explore Artifact" to view comprehensive information including:
  - Quick Facts (period, date, region, medium, location)
  - Historical Context
  - Artistic Significance
  - Cultural Significance
  - Did You Know? section

### Content
- **8 Historical Periods**: Indus Valley, Mauryan, Gupta, Chola, Mughal, Rajput, Bengal School, Modern
- **16 Artifacts** with historically accurate descriptions
- **Art Across Time** — Educational narrative on the evolution of Indian art
- **Statistics Section** with animated counters
- **How to Explore** — Step-by-step user guide

### Design & UX
- Premium museum-inspired visual design
- Warm cream/off-white color palette with gold accents
- Elegant typography (Playfair Display, Inter, Cormorant Garamond)
- Smooth scroll animations and transitions
- Staggered card entrance animations
- Hover effects on cards, buttons, and timeline points
- Fully responsive (desktop, tablet, mobile)

### Accessibility
- Semantic HTML5 structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Visible focus states
- Good color contrast
- Alt text / role attributes for images

## 🛠 Technologies

| Technology | Purpose |
|-----------|---------|
| HTML5 | Semantic page structure |
| CSS3 | Styling, animations, responsive design |
| Vanilla JavaScript | Data management, DOM manipulation, interactions |
| Google Fonts | Typography (Playfair Display, Inter, Cormorant Garamond) |

**No frameworks, libraries, build tools, or backend servers required.**

## 🚀 How to Run

1. Download or clone the project folder
2. Open `index.html` in any modern web browser
3. That's it! No installation, no build step, no server required.

```
indian-art-timeline/
├── index.html    ← Open this file in a browser
├── style.css     ← All styles
├── script.js     ← All data and logic
└── README.md     ← This file
```

## 📝 How to Add New Artifacts

All artifact data is stored in the `artifacts` array in `script.js`. To add a new artifact:

1. Open `script.js`
2. Find the `artifacts` array
3. Add a new object with this structure:

```javascript
{
  id: 17,                              // Unique number
  name: 'Artifact Name',
  period: 'Period Name',               // Must match a period in the periods array
  periodId: 'period-id',               // Must match a period's id
  date: 'c. Date',
  medium: 'Material/Technique',
  location: 'Museum/Location',
  region: 'Geographic Region',
  shortDescription: 'Brief description for the card.',
  historicalContext: 'Detailed historical context...',
  artisticSignificance: 'Artistic analysis...',
  culturalSignificance: 'Cultural importance...',
  didYouKnow: 'Interesting fact...',
  gradient: 'linear-gradient(...)',     // CSS gradient for the card image
  pattern: 'period-id'                 // CSS pattern class (indus, mauryan, gupta, etc.)
}
```

To add a new **period**, add an entry to the `periods` array:

```javascript
{
  id: 'period-id',
  name: 'Period Name',
  dateRange: 'Date Range',
  timelineDate: 'Short Date',
  description: 'Period description...',
  color: '#hexcolor',
  accentColor: '#hexcolor',
  icon: '🎭'
}
```

Then add a matching CSS pattern in `style.css` for the new period's visual style.

## 🎨 How the Timeline Works

1. **Data-Driven**: All content is stored in JavaScript arrays (`periods` and `artifacts`), making it easy to update
2. **Dynamic Rendering**: The timeline, filter buttons, and artifact cards are all generated from data
3. **State Management**: A simple state object tracks the active period, filter, search query, and modal state
4. **Intersection Observer**: Used for scroll-triggered animations and the statistics counter
5. **Event Delegation**: Efficient event handling for search, filters, and modal interactions

## 📱 Responsive Breakpoints

| Breakpoint | Layout Changes |
|-----------|---------------|
| > 1024px | Full desktop layout, horizontal timeline |
| 768–1024px | 2-column cards, adjusted spacing |
| < 768px | Vertical timeline, single-column cards, mobile nav |
| < 480px | Compact layout, smaller stats |

## 📄 License

Educational prototype — for academic use only.

---

*Built as an interactive educational tool for exploring India's rich artistic heritage.*
