# Worker Management Dashboard - Bootstrap 5 Templates

Modern, dark-themed dashboard templates for managing workers in a Next.js + Django/Celery/Python full-stack application.

## 📋 Features

- **Dark Mode Only**: Beautiful dark theme optimized for extended viewing
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Bootstrap 5**: Built with the latest Bootstrap framework
- **Modern UI/UX**: Clean, consistent, and visually appealing interface
- **Inter Font**: Professional typography throughout

## 📁 Files Included

- `dashboard.html` - Main worker status panel showing all workers
- `generate-video.html` - Video generation interface with queue management
- `generate-image.html` - Coming soon page for image generation
- `upscale.html` - Coming soon page for video/image upscaling
- `styles.css` - Custom dark theme styling

## 🎨 Design Features

### Navigation Bar
- Dashboard
- Generate Video (Active)
- Generate Image (Coming Soon)
- Upscale Video/Image (Coming Soon)
- User profile icon

### Dashboard Page
- Statistics cards showing:
  - Total Workers
  - Active Workers
  - Suspended Workers
  - Idle/AFK Workers
- Comprehensive worker table with columns:
  - Username
  - Server
  - Status (Active/Suspended/Idle)
  - Level
  - Age
  - Farming State
  - Gems Earned
  - Ping
  - Total Gems
  - Malady
  - Inventory
  - Action buttons
- Sortable columns
- Pagination
- Real-time status indicators

### Generate Video Page
- Video configuration form
- Project settings
- Resolution selection (720p, 1080p, 2K, 4K)
- Duration slider
- Worker assignment
- Priority selection
- Real-time queue display
- Recent completions list

## 🚀 Integration with Next.js + Django

### For Next.js:
1. Convert HTML templates to React/Next.js components
2. Use the `styles.css` as a starting point for your CSS modules or Tailwind config
3. Implement API calls to Django backend
4. Add state management (Redux/Zustand) for real-time updates

### For Django/Celery:
1. Create REST API endpoints for:
   - Worker status listing
   - Video generation tasks
   - Queue management
   - Task status updates
2. Use Celery for background task processing
3. Implement WebSocket connections for real-time updates

### Example API Endpoints:
```
GET  /api/workers/             - List all workers
GET  /api/workers/{id}/        - Get worker details
POST /api/tasks/video/         - Create video generation task
GET  /api/tasks/queue/         - Get task queue
GET  /api/tasks/completed/     - Get completed tasks
```

## 🎯 Color Scheme

- **Background Primary**: #0f1419
- **Background Secondary**: #1a1f2e
- **Background Tertiary**: #242b3d
- **Primary Blue**: #3b82f6
- **Success Green**: #10b981
- **Warning Orange**: #f59e0b
- **Danger Red**: #ef4444
- **Info Cyan**: #06b6d4

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## 🔧 Customization

All colors and styling are defined in CSS variables at the top of `styles.css`:

```css
:root {
    --bg-primary: #0f1419;
    --bg-secondary: #1a1f2e;
    --primary: #3b82f6;
    /* ... */
}
```

Simply modify these variables to match your brand colors.

## 📦 Dependencies

- Bootstrap 5.3.0 (CDN)
- Bootstrap Icons 1.11.1 (CDN)
- Google Fonts - Inter (CDN)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Notes

- All pages use consistent styling and navigation
- Tables are horizontally scrollable on mobile devices
- Icons from Bootstrap Icons library
- Hover effects and smooth transitions throughout
- Dark theme optimized for reduced eye strain

## 🚦 Getting Started

1. Open `dashboard.html` in a modern web browser
2. Navigate between pages using the top navigation bar
3. Customize the templates for your specific needs
4. Integrate with your Next.js and Django backend

## 💡 Tips for Integration

1. **Real-time Updates**: Use WebSockets or Server-Sent Events for live worker status
2. **State Management**: Implement proper state management for complex UI updates
3. **API Integration**: Create a clean API layer between frontend and Django backend
4. **Error Handling**: Add proper error states and loading indicators
5. **Authentication**: Implement user authentication and authorization
6. **Testing**: Write tests for both frontend components and backend APIs

---

Built with ❤️ for modern web applications
