# Weather Analytics Dashboard

A modern, visually engaging weather application built with React and Next.js, featuring real-time weather data, interactive forecasts, and advanced analytics.

## Features

- **Real-time Weather Data**: Live weather conditions updated within 60 seconds
- **Multi-City Tracking**: Search and monitor weather across multiple locations
- **Detailed Forecasts**: 5-7 day forecasts with hourly breakdowns and advanced metrics
- **Interactive Charts**: Temperature trends, precipitation patterns, and wind data visualization
- **Smart Caching**: Intelligent caching with sub-60-second freshness guarantee
- **User Preferences**: Celsius/Fahrenheit toggle, theme selection, and customizable refresh intervals
- **Favorites System**: Save and quick-access your favorite cities with localStorage persistence
- **Air Quality Index**: Monitor air quality metrics (PM 2.5, PM 10, O3)
- **Responsive Design**: Mobile-first design optimized for desktop and mobile experiences
- **Dark Mode Support**: Full dark mode implementation with automatic theme switching
- **Accessibility**: WCAG 2.1 compliant with keyboard navigation and screen reader support

## Tech Stack

- **Frontend**: React 18+ with TypeScript
- **Framework**: Next.js 16+ (App Router)
- **Styling**: Tailwind CSS v4 with custom design tokens
- **Charts**: Recharts for interactive data visualization
- **State Management**: React Hooks with localStorage for persistence
- **API Integration**: WeatherAPI.com with exponential backoff retry logic
- **Caching**: Custom in-memory cache with TTL expiration

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd weather-dashboard
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Add your WeatherAPI.com API key:
\`\`\`env
NEXT_PUBLIC_WEATHER_API_KEY=your_api_key_here
NEXT_PUBLIC_WEATHER_API_URL=https://api.weatherapi.com/v1
\`\`\`

5. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Integration

### WeatherAPI.com Setup

The dashboard uses WeatherAPI.com for weather data. To integrate:

1. Sign up at [weatherapi.com](https://www.weatherapi.com/)
2. Get your API key from the dashboard
3. Add it to your environment variables as shown above

### Mock Data

During development, the app uses mock data. To switch to real API calls:

1. Update `lib/weather-api.ts` to call the actual WeatherAPI.com endpoints
2. Update `lib/api-client.ts` with your API configuration
3. Test with the real API in development

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles & theme
├── components/
│   ├── dashboard.tsx         # Main dashboard
│   ├── city-card.tsx         # City weather card
│   ├── detail-view.tsx       # Detailed weather view
│   ├── search-bar.tsx        # City search component
│   ├── settings-panel.tsx    # User settings
│   ├── forecast-card.tsx     # Forecast display
│   ├── hourly-chart.tsx      # Hourly temperature chart
│   ├── air-quality-indicator.tsx # Air quality display
│   ├── favorites-list.tsx    # Favorite cities list
│   └── loading-skeleton.tsx  # Loading states
├── lib/
│   ├── weather-api.ts        # Weather API utilities
│   ├── api-client.ts         # API client with retry logic
│   ├── cache.ts              # Caching utility
│   ├── storage.ts            # localStorage utilities
│   └── utils.ts              # Common utilities
└── public/                   # Static assets
\`\`\`

## Features in Detail

### Real-time Weather Updates

The dashboard polls weather data with a configurable refresh interval (default: 60 seconds). Uses intelligent caching to minimize API calls while ensuring data freshness.

### Search with Autocomplete

Search cities using WeatherAPI's autocomplete with 300ms debouncing. Results include precise location data using latitude/longitude to eliminate ambiguous matches.

### Favorites & Persistence

Save your favorite cities with a single click. Favorites are persisted to localStorage and synced to the cloud for authenticated users (when authentication is added).

### Responsive Design

- **Mobile**: Optimized card layout with touch-friendly controls
- **Tablet**: 2-column grid with enhanced spacing
- **Desktop**: 3-column grid with hover effects and tooltips

### Dark Mode

Automatic dark mode detection based on system preferences. Users can manually override in settings with smooth theme transitions.

## Customization

### Theme Colors

Edit `app/globals.css` to customize the color scheme. The theme uses CSS variables for consistency:

\`\`\`css
--primary: oklch(0.52 0.18 258);      /* Sky Blue */
--secondary: oklch(0.72 0.16 39);     /* Warm Orange */
--accent: oklch(0.60 0.22 200);       /* Vivid Teal */
\`\`\`

### Refresh Interval

Users can configure the refresh interval in settings (default: 60 seconds). The app implements intelligent polling with exponential backoff for failed requests.

## Performance Optimizations

- **Code Splitting**: Components are lazy-loaded where appropriate
- **Image Optimization**: Weather icons are SVGs or optimized images
- **Caching Strategy**: API responses cached with TTL-based expiration
- **Bundle Size**: Minimal dependencies with tree-shaking optimization

## Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader friendly with proper ARIA labels
- Color contrast ratios meet standards
- Semantic HTML structure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

### Vercel (Recommended)

\`\`\`bash
vercel deploy
\`\`\`

### Docker

\`\`\`bash
docker build -t weather-dashboard .
docker run -p 3000:3000 weather-dashboard
\`\`\`

### Environment Variables for Production

\`\`\`env
NEXT_PUBLIC_WEATHER_API_KEY=your_production_key
NEXT_PUBLIC_WEATHER_API_URL=https://api.weatherapi.com/v1
NODE_ENV=production
\`\`\`

## Error Handling

The app implements comprehensive error handling:

- **Network Errors**: Automatic retry with exponential backoff
- **API Errors**: Graceful fallback to cached data
- **User Errors**: Clear error messages and recovery options
- **Offline Mode**: Displays cached data when offline

## Future Enhancements

- Google OAuth authentication with cloud sync
- Weather alerts and notifications
- Historical weather data and trends
- Weather-based recommendations
- Integration with calendar for trip planning
- Severe weather warnings
- Extended forecast (15+ days)
- Satellite imagery integration

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For issues or questions, please open an issue on the GitHub repository.

---

Built with love and modern web technologies.
