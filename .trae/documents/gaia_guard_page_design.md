# GaiaGuard Page Design Document

## 1. Design System

### 1.1 Color Palette
- **Primary Background**: `bg-slate-950` (Deep Space Blue)
- **Secondary Background**: `bg-slate-900` (Panel Backgrounds)
- **Primary Accent**: `text-cyan-400` (Holographic Blue)
- **Alert Colors**:
  - Critical: `text-red-500` / `bg-red-500/10`
  - Warning: `text-orange-500` / `bg-orange-500/10`
  - Safe: `text-emerald-500` / `bg-emerald-500/10`
- **Text**: `text-slate-50` (Primary), `text-slate-400` (Secondary)

### 1.2 Typography
- **Headings**: Orbitron (Futuristic/Sci-Fi)
- **Body**: Inter (Clean/Readable)
- **Monospace**: JetBrains Mono (Code/Data)

### 1.3 Components
- **Cards**: Glassmorphism effect (`backdrop-blur-md`, `bg-slate-900/50`, `border-slate-800`)
- **Buttons**:
  - Primary: Cyan glow effect, hover lift
  - Secondary: Outlined slate, hover white
  - Danger: Red glow pulse
- **Inputs**: Transparent background, bottom border only, focus glow

---

## 2. Page Specifications

### 2.1 Global Command Center (Home /)
**Layout**: Full-screen 3D Globe background with overlay UI.
- **Header**:
  - Left: "GaiaGuard" Logo (Holographic text)
  - Center: Global Status Ticker (Running text of latest alerts)
  - Right: User Profile, Settings, Voice Command Trigger
- **Main View**:
  - Interactive 3D Earth (Three.js/Mapbox)
  - Markers for active disasters
  - Layers toggle (Weather, Seismic, Population)
- **Sidebar (Collapsible)**:
  - "Active Alerts" list
  - "Recent Simulations"
- **Bottom Bar**:
  - "Quick Simulate" input
  - System status indicators (Server, ML Model, Satellite Link)

### 2.2 AI Simulation Studio (/simulate)
**Layout**: Two-column layout (Controls + Visualization).
- **Left Panel (Controls)**:
  - "Disaster Type" selector (Flood, Earthquake, Fire, Storm)
  - "Parameters" sliders (Magnitude, Duration, Radius)
  - "Location" search/input
  - "Run Simulation" CTA (Large, pulsing)
- **Right Panel (Visualization)**:
  - 3D Viewport (Unity/Three.js render)
  - Real-time impact metrics overlay (Casualties, Cost, Infrastructure)
  - Timeline scrubber to view progression

### 2.3 Alert Management Hub (/alerts)
**Layout**: Dashboard grid.
- **Top Row**: Stats (Active Alerts, People at Risk, Sent Notifications)
- **Main Area**:
  - Map view of active alert zones
  - List of drafted/sent alerts
- **Action Panel**:
  - "Create New Alert" wizard
  - Template selector
  - Channel selection (SMS, Email, Push)

### 2.4 3D Visualization Engine (/visualize)
**Layout**: Immersive Mode (Hidden UI, revealed on hover).
- **Canvas**: Full-screen WebGL render of specific city.
- **Controls**:
  - Camera angles (Drone view, Satellite view, Street view)
  - Data Layers (Flood water level, Fire spread, Building damage)
- **HUD**:
  - Minimalist overlay showing critical stats (Wind speed, Water depth)

### 2.5 User Dashboard (/dashboard)
**Layout**: Bento-box grid.
- **Profile Card**: User info, Role badge.
- **Saved Simulations**: Grid of thumbnails.
- **Notification History**: Timeline of received alerts.
- **API Keys**: For dev/agency users.

---

## 3. Interaction Design

### 3.1 Voice Commands
- **Trigger**: "Hey Gaia" or Microphone icon click.
- **Feedback**:
  - Visual: Waveform animation in bottom center.
  - Audio: TTS response ("Simulation started for Tokyo").
- **States**: Listening (Blue pulse), Processing (Rotating ring), Success (Green flash), Error (Red shake).

### 3.2 Easter Eggs
- **"Sudo Simulate Apocalypse"**: Screen shakes, red tint, "DEFCON 1" overlay.
- **"Gaia Dance"**: UI elements bounce/rotate to beat.

## 4. Responsive Strategy
- **Desktop**: Full 3D capabilities, multi-panel layouts.
- **Tablet**: Touch-optimized controls for map, simplified sidebar.
- **Mobile**: Focus on Alerts and Status. 3D view simplified or static maps.
