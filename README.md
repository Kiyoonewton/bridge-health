# LifeNet Health Website

A modern Next.js website for LifeNet Health, featuring Analytics & Control Tower, Tissue Science & Research, and Clinical Education modules.

## Features

- **Analytics & Control Tower**: Real-time dashboards and evidence packs to drive decisions
- **Tissue Science & Research**: Institute of Regenerative Medicine information and collaboration forms
- **Clinical Education**: Training programs, webinars, and continuing education resources
- **Responsive Design**: Mobile-friendly layout using Tailwind CSS
- **Type-Safe**: Built with TypeScript for better development experience

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- PostCSS & Autoprefixer

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn package manager

### Installation

1. Extract the zip file
2. Navigate to the project directory:
   ```bash
   cd lifenet-health
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Building for Production

Create an optimized production build:

```bash
npm run build
```

This will generate a static export in the `out` directory.

### Running Production Build

After building, you can serve the static files:

```bash
npm start
```

## Project Structure

```
lifenet-health/
├── app/
│   ├── analytics/          # Analytics & Control Tower page
│   ├── research/           # Tissue Science & Research page
│   ├── education/          # Clinical Education page
│   ├── donor-community/    # Donor & Community page
│   ├── workforce/          # Workforce page
│   ├── wound-program/      # Wound Program page
│   ├── donor-recipient/    # Donor-Recipient page
│   ├── apis/               # APIs page
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   └── Navigation.tsx      # Navigation component
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies

```

## Pages

- **Home** (`/`): Overview of LifeNet Health services
- **Analytics** (`/analytics`): Analytics & Control Tower module
- **Research** (`/research`): Tissue Science & Research with collaboration form
- **Education** (`/education`): Clinical Education with registration forms
- **Donor & Community** (`/donor-community`): Coming soon
- **Workforce** (`/workforce`): Coming soon
- **Wound Program** (`/wound-program`): Coming soon
- **Donor-Recipient** (`/donor-recipient`): Coming soon
- **APIs** (`/apis`): Coming soon

## Customization

### Colors

Edit the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: '#0066cc',
  secondary: '#004080',
}
```

### Content

Page content can be modified in the respective files under the `app/` directory.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## License

© 2025 DAMUA • LifeNet Health. All rights reserved.
# bridge-health
