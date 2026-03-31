# Tracktr Web

Tracktr Web is the custom, modern web user interface for the **Tracktr** GPS tracking platform. Built with React and Redux, it serves as the dedicated frontend application that connects to the high-performance Tracktr Java backend. 

It completely replaces the standard Traccar UI, offering a significantly enhanced, responsive, and intuitive experience for fleet managers, asset trackers, and end-users.

## 🔗 Backend Repository
This repository contains **only the frontend source code**. It requires the Tracktr backend server to function. 
* **Backend Repository:** [tracktr](https://github.com/reneellup-consulting/tracktr)

## ✨ Key Features

* **Real-Time Interactive Map:** Live tracking of assets and devices using a high-performance map view with customizable layers and Google Maps styling integration.
* **History Playback & Analysis:** Review past trips, routes, and events with interactive history playback and synchronized speed/telemetry charts.
* **Geofence Management:** Easily create, edit, and monitor polygon and circular geofences directly from the map interface.
* **Comprehensive Dashboards:** View statistics, active device lists, top assets, and recent notifications at a glance.
* **Responsive Design:** A fully responsive UI that works seamlessly across desktop and tablet displays.
* **Real-time Synchronization:** Utilizes WebSockets (`SocketController`) to instantly reflect telemetry, alerts, and status changes without refreshing the page.
* **Custom Theming:** Support for dynamic themes (Light/Dark) to suit user preferences.

## 🛠️ Technology Stack

* **Core Framework:** React.js
* **State Management:** Redux (with modular reducers for Assets, Devices, Geofences, Sessions, etc.)
* **Styling:** Custom CSS and Bootstrap (including RTL support)
* **Real-Time Comm:** WebSockets
* **Routing & Navigation:** React Router 

## 🚀 Getting Started

### Prerequisites
* Node.js (v14 or higher recommended)
* npm or yarn
* A running instance of the **Tracktr backend server**

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>/tracktr-web.git
   cd tracktr-web
