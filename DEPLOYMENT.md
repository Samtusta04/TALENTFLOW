# Deployment Guide for TALENTFLOW

## Quick Deploy to Vercel

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel automatically detects Vite and builds your app
5. Your app is live!

## Deploy to Netlify

1. **Via Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   npm run build
   netlify deploy --prod --dir dist
   ```

2. **Via GitHub**:
   - Push to GitHub
   - Connect repo in Netlify dashboard
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

## Deploy to GitHub Pages

1. Create a GitHub repository
2. Push your code
3. Install `gh-pages`:
   ```bash
   npm install --save-dev gh-pages
   ```
4. Add to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
5. Run `npm run deploy`

## Environment Variables

No environment variables needed! Everything works out of the box:
- MSW runs in development mode automatically
- Mock API provides all necessary endpoints
- No backend required

## Build Configuration

The app is pre-configured with Vite for optimal performance:
- Automatic code splitting
- Asset optimization
- Minification
- Tree-shaking

## Static File Handling

All static files in `public/` are automatically copied to `dist/` during build.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Not tested on IE11 (not supported)

## Performance

The production build is optimized for:
- Fast page loads
- Small bundle sizes
- Code splitting for efficient loading
- Asset optimization

## Troubleshooting

### Build Errors
- Ensure Node.js version 18+ is installed
- Run `npm install` before building
- Check for TypeScript errors: `npm run build`

### Deployment Errors
- Verify `dist` folder exists after build
- Check build logs in deployment platform
- Ensure all dependencies are in `dependencies` (not `devDependencies`)

### MSW Issues in Production
- MSW only runs in development
- In production, set up a real backend API
- Update `src/lib/api.ts` to point to production API
