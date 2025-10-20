# JSON to Chart - Copilot Instructions

This is a modern React application built with Next.js 15, TypeScript, and Tailwind CSS for converting JSON data to dynamic charts.

## Project Overview

The application provides a user-friendly interface for:
- JSON data input via text area or drag-and-drop file upload
- Dynamic chart generation with multiple chart types (bar, line, pie, area, scatter)
- Real-time chart customization (colors, axes, titles)
- Chart download functionality in PNG format
- Responsive design for desktop and mobile

## Architecture

### Main Components
- `JsonInput.tsx`: Handles JSON data input and file upload with validation
- `ChartConfigurator.tsx`: Provides chart configuration options (type, axes, colors)
- `ChartDisplay.tsx`: Renders charts using Recharts library with download functionality
- `page.tsx`: Main application layout and state management

### Key Technologies
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type safety and better development experience
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Recharts**: Chart library for React
- **React Dropzone**: File upload with drag-and-drop
- **html2canvas**: Chart image generation for download

### State Management
- Uses React hooks (useState) for local state
- Automatic chart configuration when new data is loaded
- Real-time updates for configuration changes

## Development Guidelines

### Adding New Chart Types
1. Update `ChartConfig` type in `src/types/index.ts`
2. Add option to `CHART_TYPES` in `ChartConfigurator.tsx`
3. Implement render logic in `ChartDisplay.tsx`

### Data Format Requirements
- JSON must be an array of objects
- Objects should have consistent keys
- Numeric fields for Y-axis, string/numeric fields for X-axis
- Supports nested objects but only top-level properties for charting

### Styling Conventions
- Uses Tailwind CSS utility classes
- Responsive design with mobile-first approach
- Consistent spacing and color scheme
- Dark mode support through Tailwind

## Running the Project

```bash
npm install          # Install dependencies
npm run dev         # Start development server
npm run build       # Build for production
npm run start       # Start production server
```

Access the application at http://localhost:3000

## Code Quality

- TypeScript strict mode enabled
- ESLint configuration for code quality
- Proper error handling and user feedback
- Accessible design with semantic HTML
- Performance optimized with React best practices