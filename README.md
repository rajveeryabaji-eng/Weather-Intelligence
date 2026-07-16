# 🌦️ Weather Intelligence App

A beautiful, high-fidelity, client-side Weather Intelligence platform designed with React, TypeScript, and Tailwind CSS. The application connects to open public APIs to fetch real-time weather metrics, display dynamic 7-day extended forecast sliders, and generate action-oriented daily planning briefings.

Operates **purely in the client browser** without server-side dependencies—perfectly optimized for direct static hosting on **Cloudflare Pages**.

---

## 🛠️ Main Capabilities

- **Smart Geocoding Integration**: Queries the public Open-Meteo Geocoding API to resolve coordinates, flags, and formatted local names.
- **Dynamic 7-Day Forecasting**: Displays maximum/minimum ranges compared to the week's absolute trends, complete with customized icon sets.
- **Actionable Prep Checklists**: Generates dynamic safety checklists (e.g. UV advice, rain preparation, high wind warnings) that users can interactively check off.
- **Persistent Queries**: Automatically saves recently searched cities to browser `localStorage` for quick navigation on subsequent visits.
- **Unit Flexibility**: Fluid, global toggling between Celsius (°C) and Fahrenheit (°F).

---

## 🚀 Step-by-Step Deployment Guide

Follow these exact steps to connect this project to your GitHub profile and deploy it live on **Cloudflare Pages**.

### Part 1: Exporting from AI Studio to GitHub

1. **Download Code or Connect to GitHub**:
   - In the Google AI Studio UI, open the **Settings** or **Export** menu in the top-right corner.
   - Choose **Export to GitHub** (or click **Download as ZIP** if you want to push manually).
2. **Create a New Repository**:
   - Go to your personal [GitHub Dashboard](https://github.com) and click **New Repository**.
   - Set the repository name (e.g., `weather-intelligence-dashboard`), select **Public** or **Private**, and leave other options blank.
3. **Initialize and Push Code (If using ZIP download)**:
   ```bash
   # Extract the ZIP and open terminal inside the directory
   git init
   git add .
   git commit -m "Initialize Weather Intelligence Applet"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/weather-intelligence-dashboard.git
   git push -u origin main
   ```

---

### Part 2: Hosting on Cloudflare Pages

Cloudflare Pages provides blazing-fast, globally-distributed static web hosting directly integrated with your GitHub commits.

1. **Log in to Cloudflare**:
   - Navigate to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and click on **Workers & Pages** in the left-hand navigation sidebar.
2. **Create a Pages Project**:
   - Select the **Pages** tab and click **Connect to Git**.
   - Authorize Cloudflare to access your GitHub account, then select the `weather-intelligence-dashboard` repository from the list.
3. **Configure Build Settings**:
   - Select the **Framework Preset**: `Vite` (or `None`).
   - Fill in the exact operational variables:
     * **Build Command**: `npm run build`
     * **Build Output Directory**: `dist`
     * **Root Directory**: Leave blank (root `/`)
4. **Environment Variables**:
   - *No secret tokens or private keys are required!* The application operates entirely via open, unauthenticated endpoints. Leave this section blank.
5. **Deploy**:
   - Click **Save and Deploy**. Cloudflare Pages will run `npm run build` to compile the app and will generate a unique sub-domain (e.g. `weather-intelligence.pages.dev`) with full HTTPS certificates immediately active!
   - Every subsequent commit pushed to your GitHub `main` branch will automatically trigger an incremental preview rebuild on Cloudflare.

---

## 💻 Local Development

To run this prototype locally on your system:

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Build the production build locally
npm run build
```

---

## ⚙️ Data Provider Attributions

- Coordinate Resolution and Weather metrics are supplied by **[Open-Meteo Public APIs](https://open-meteo.com/)** under the Creative Commons Attribution 4.0 International License (CC BY 4.0).
