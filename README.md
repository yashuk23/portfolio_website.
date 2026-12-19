# Yash Kanawade — Developer Portfolio

A modern, responsive, dark-themed software developer portfolio built with **React.js**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Dark Glassmorphism Design**: Deep charcoal slate aesthetic with subtle ambient glow, architectural grid, and crisp typography.
- **Responsive Navigation**: Sticky glassmorphism navbar with active section highlighting, smooth scrolling, and animated mobile drawer.
- **Modular Data Architecture**: Projects, skills, experience, achievements, and education are cleanly separated in `src/data/`.
- **Contact Form with EmailJS + Mailto Fallback**: Uses EmailJS when configured via environment variables, and falls back gracefully to a pre-filled `mailto:` action when unconfigured.
- **Accessibility & Performance**: Respects `prefers-reduced-motion`, semantic HTML, lazy-loaded images, and optimized production bundling.
- **Netlify-Ready**: Includes `netlify.toml` and `public/_redirects` for zero-config SPA deployment.

## Project Structure

```text
public/
├── _redirects                  # SPA fallback routing for Netlify
├── favicon.svg                 # Site favicon
├── images/                     # Place actual project screenshots here
└── Yash_Kanawade_Resume.pdf    # Add your resume PDF here
src/
├── components/                 # Reusable UI sections & components
├── data/
│   ├── portfolioData.js        # Stats, experience, achievements, education
│   ├── projects.js             # Featured project definitions
│   └── skills.js               # Categorized technical skills
├── hooks/
│   └── useActiveSection.js     # IntersectionObserver active nav hook
├── App.jsx
├── index.css
└── main.jsx
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Adding Your Resume & Project Screenshots

- **Resume PDF**: Place your actual resume file at `public/Yash_Kanawade_Resume.pdf`. The Hero and Contact download buttons link directly to `/Yash_Kanawade_Resume.pdf`.
- **Project Screenshots**: Place screenshots inside `public/images/` (for example `public/images/smart-campus.png`) and set the `image` property in `src/data/projects.js` to `'/images/smart-campus.png'`.

## Enabling EmailJS (Optional)

Create a `.env` file in the project root (see `.env.example`):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> Never commit `.env` to GitHub. `.gitignore` already excludes `.env` files.

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Yash Kanawade developer portfolio"
git branch -M main
git remote add origin https://github.com/yashuk23/<your-repo-name>.git
git push -u origin main
```

## Deploying on Netlify

1. Log in to [Netlify](https://app.netlify.com/) and click **Add new site → Import an existing project**.
2. Connect your GitHub repository.
3. Netlify will automatically read `netlify.toml`:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. (Optional) To enable EmailJS in production, go to **Site configuration → Environment variables** and add:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
5. Click **Deploy site**.
