// Add a real `repoUrl` to a project to show its GitHub button.
// "View Project" opens the highlights panel; add a `liveUrl` later if you deploy any of them.
export const projects = [
  {
    id: 'ai-video-identifier',
    title: 'AI Video Identifier',
    category: 'Artificial Intelligence / Machine Learning',
    visual: 'video',
    description:
      'An AI-powered video analysis system designed to identify AI-generated and manipulated videos (deepfakes).',
    highlights: ['AI-based video identification', 'Deepfake detection', 'Video authenticity analysis'],
    tags: ['AI', 'Deepfake detection', 'Video analysis'],
    repoUrl: null,
  },
  {
    id: 'freshguard',
    title: 'FreshGuard AI',
    category: 'AI / IoT',
    visual: 'sensor',
    description:
      'An AI-powered food spoilage detection system that monitors food freshness using environmental sensors and intelligent analysis.',
    highlights: ['ESP32-based prototype', 'MQ-135 gas sensor', 'DHT22 temperature and humidity sensor', 'Food freshness monitoring'],
    tags: ['ESP32', 'MQ-135', 'DHT22'],
    repoUrl: null,
  },
  {
    id: 'movie-ticket-booking',
    title: 'Movie Ticket Booking System',
    category: 'Full Stack Web Development',
    visual: 'movie',
    description:
      'A web-based movie ticket booking application that allows users to explore movies, select seats, and manage ticket bookings.',
    highlights: ['Movie listings', 'Seat selection interface', 'Ticket booking workflow', 'Responsive user interface'],
    tags: ['Seat selection', 'Booking workflow', 'Responsive UI'],
    repoUrl: null,
  },
  {
    id: 'url-shortener',
    title: 'URL Shortener',
    category: 'Full Stack Web Development',
    visual: 'link',
    description: 'A web application that converts long URLs into short, shareable links.',
    highlights: ['URL shortening', 'Short-link generation', 'Redirect functionality', 'Simple and user-friendly interface'],
    tags: ['URL shortening', 'Redirects'],
    repoUrl: null,
  },
]