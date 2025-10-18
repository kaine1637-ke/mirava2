# AI Worker Platform - Dark Theme Templates

Bootstrap 5 + CSS templates untuk platform AI processing dengan Next.js + Django/Celery backend. Template ini menggunakan tema gelap yang konsisten dan modern dengan fokus pada worker management dan AI processing.

## 📁 File Structure

```
├── dashboard.html          # Main dashboard dengan worker status panel
├── generate-video.html     # Halaman generate video dengan form lengkap
├── coming-soon.html        # Template untuk fitur yang akan datang
├── styles.css             # Custom CSS untuk dark theme
└── README.md              # Dokumentasi ini
```

## 🎨 Design Features

### Dark Theme Consistency
- **Background Colors**: `#1a1d29` (dark) dan `#151821` (darker)
- **Primary Color**: `#3b82f6` (blue)
- **Typography**: Inter font family untuk keterbacaan optimal
- **Consistent spacing**: Menggunakan Bootstrap 5 spacing system

### Navigation Bar
- Logo dengan ikon CPU
- Menu utama: Dashboard, Generate Video, Generate Image (Coming Soon), Upscale Video/Image (Coming Soon)
- User dropdown dengan profile, settings, logout
- Responsive design dengan hamburger menu

### Worker Status Panel
- Real-time status indicators (Active, Idle, Suspended)
- Statistics cards dengan icons dan colors yang sesuai
- Sortable table dengan pagination
- Action dropdowns untuk setiap worker
- Status badges dengan color coding

## 📱 Pages Overview

### 1. Dashboard (`dashboard.html`)
**Worker Status Panel** - Halaman utama untuk monitoring workers
- **Statistics Cards**: Active, Idle, Suspended, Total workers
- **Worker Table**: Menampilkan semua worker dengan informasi lengkap:
  - Username dengan status indicator
  - Server assignment
  - Status badge (Active/Idle/Suspended)
  - Level, Age, Farming State
  - Gems earned, Ping, Inventory
  - Action dropdown menu
- **Real-time Updates**: Auto-refresh functionality
- **Filtering & Sorting**: Status filter dan sortable columns

### 2. Generate Video (`generate-video.html`)
**AI Video Generation Interface**
- **Video Prompt**: Textarea untuk deskripsi video
- **Settings**: Duration, Resolution, Model selection
- **Advanced Options**: Inference steps, Seed, Batch size
- **Worker Assignment**: Auto atau manual worker selection
- **Sidebar**: Worker status, Recent generations, Tips & Guidelines
- **Form Validation**: Client-side validation dan loading states

### 3. Coming Soon (`coming-soon.html`)
**Template untuk fitur yang belum tersedia**
- **Feature Preview**: Cards untuk Generate Image dan Upscale
- **Development Roadmap**: Timeline dengan progress indicators
- **Newsletter Signup**: Email subscription form
- **Progress Bars**: Visual progress untuk setiap fitur

## 🛠 Integration dengan Next.js + Django

### Frontend (Next.js)
```javascript
// Contoh integration dengan Next.js
// pages/dashboard.js
import Head from 'next/head'
import { useState, useEffect } from 'react'

export default function Dashboard() {
  const [workers, setWorkers] = useState([])
  
  useEffect(() => {
    // Fetch worker data dari Django API
    fetchWorkers()
  }, [])
  
  const fetchWorkers = async () => {
    const response = await fetch('/api/workers/')
    const data = await response.json()
    setWorkers(data)
  }
  
  return (
    <div>
      <Head>
        <title>Worker Dashboard</title>
        <link href="/styles.css" rel="stylesheet" />
      </Head>
      {/* Template HTML content */}
    </div>
  )
}
```

### Backend (Django/Celery)
```python
# models.py
from django.db import models

class Worker(models.Model):
    STATUS_CHOICES = [
        ('ACTIVE', 'Active'),
        ('IDLE', 'Idle'),
        ('SUSPENDED', 'Suspended'),
    ]
    
    username = models.CharField(max_length=100)
    server = models.CharField(max_length=50)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    level = models.IntegerField()
    gems_earned = models.IntegerField()
    ping = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

# views.py
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def worker_list(request):
    workers = Worker.objects.all()
    serializer = WorkerSerializer(workers, many=True)
    return Response(serializer.data)

# tasks.py (Celery)
from celery import shared_task

@shared_task
def generate_video(prompt, duration, resolution):
    # AI video generation logic
    return {"status": "completed", "video_url": "..."}
```

## 🎯 Customization

### Colors
Edit variabel CSS di `styles.css`:
```css
:root {
    --bs-dark: #1a1d29;        /* Background utama */
    --bs-darker: #151821;      /* Background card/nav */
    --bs-primary: #3b82f6;     /* Primary blue */
    --bs-success: #10b981;     /* Success green */
    --bs-warning: #f59e0b;     /* Warning yellow */
    --bs-danger: #ef4444;      /* Danger red */
}
```

### Typography
Ganti font family:
```css
* {
    font-family: 'Your-Font', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
```

### Layout
Sesuaikan spacing dan sizing:
```css
.container-fluid {
    max-width: 1400px; /* Limit max width */
}

.card {
    border-radius: 1rem; /* Rounded corners */
}
```

## 📊 Worker Status Reference

### Status Types
- **ACTIVE** (Green): Worker sedang memproses task
- **IDLE** (Yellow): Worker siap menerima task baru
- **SUSPENDED** (Red): Worker error atau dihentikan

### Farming States
- `PROCESSING_VIDEO`: Sedang generate video
- `PROCESSING_IMAGE`: Sedang generate image
- `WAITING_FOR_TASK`: Menunggu task baru
- `ERROR_PROCESSING`: Error dalam pemrosesan

## 🚀 Deployment

### Development
1. Clone template files ke project Next.js
2. Install dependencies: `npm install bootstrap@5.3.2`
3. Import CSS di `_app.js` atau layout component
4. Setup Django API endpoints
5. Configure Celery workers

### Production
1. Optimize CSS (remove unused Bootstrap components)
2. Setup CDN untuk static assets
3. Configure WebSocket untuk real-time updates
4. Setup monitoring untuk worker status
5. Add error handling dan loading states

## 🔧 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Notes

- Template menggunakan Bootstrap 5.3.2 dari CDN
- Icons dari Bootstrap Icons 1.11.1
- Font Inter dari Google Fonts
- Responsive design untuk mobile dan desktop
- Dark theme sebagai default (tidak ada light mode)
- Semua interactive elements menggunakan JavaScript vanilla

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Dark | `#1a1d29` | Background utama |
| Darker | `#151821` | Cards, Navigation |
| Primary | `#3b82f6` | Buttons, Links |
| Success | `#10b981` | Active status |
| Warning | `#f59e0b` | Idle status |
| Danger | `#ef4444` | Error status |
| Info | `#06b6d4` | Information |
| Secondary | `#374151` | Borders, Muted |

Template ini siap digunakan dan mudah diintegrasikan dengan stack Next.js + Django/Celery untuk platform AI processing yang modern dan profesional.