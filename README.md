# Availly Landing Page

**Availability you can share. Privacy you can keep.**

Availly is a privacy-first calendar sharing solution that transforms your real calendar into a clean, public availability view. People see when you're free—never what you're doing.

## What is Availly?

Availly creates a shareable link that shows your availability windows without exposing any private calendar details. Unlike traditional booking tools, we never reveal meeting titles, attendees, or event details. Your calendar stays private while others can see when you have free time slots.

## Key Features

- **Privacy-first**: Only free time slots are visible, never your private events
- **Real-time sync**: Availability updates instantly when your calendar changes
- **Time-zone smart**: Visitors see times in their local timezone automatically
- **Conflict-aware**: Busy events automatically split available time blocks
- **No account required**: Visitors can propose times without signing up

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: TailwindCSS with custom brand theme
- **UI Components**: Material-UI (MUI) free tier
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Architecture**: Component-based clean code structure

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   ├── Sections/
│   │   ├── Hero.jsx
│   │   ├── ValueProps.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── SocialProof.jsx
│   │   ├── UseCases.jsx
│   │   ├── Features.jsx
│   │   ├── Pricing.jsx
│   │   └── FAQ.jsx
│   └── Logo.jsx
├── theme/
│   └── brand.js
├── App.jsx
└── main.jsx
```

## Brand Guidelines

This landing page follows the same brand guidelines as the main Availly SaaS application, featuring:

- **Primary Colors**: Purple gradient (brand-600 to indigo-600)
- **Typography**: Inter font family with bold headings
- **Components**: Consistent card designs, buttons, and animations
- **Logo**: Animated calendar icon with sparkle effects

## Development

The project uses modern React patterns with:

- Functional components with hooks
- Framer Motion for smooth animations
- Responsive design with mobile-first approach
- Semantic HTML and accessibility considerations
- Clean, maintainable component structure

---

*Built with ❤️ for privacy-conscious professionals*