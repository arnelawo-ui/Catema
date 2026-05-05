# CATEMA Website - Caribbean Trade and Export Management Agency

A professional, responsive corporate website for CATEMA featuring all required pages and functionality.

## Features

✅ **Responsive Design** - Mobile-first approach with Tailwind CSS
✅ **6 Main Pages** - Home, About Us, Services, Caribbean Trade House, Media, Contact
✅ **Contact Form** - Fully functional inquiry form with validation
✅ **SEO Optimized** - Meta tags, structured content, semantic HTML
✅ **Professional Design** - Corporate color scheme (#003d7a primary), elegant typography
✅ **Document Downloads** - PDF resource links and materials
✅ **Service Details** - Comprehensive service descriptions
✅ **Trade House Features** - Membership benefits and facilities
✅ **Media Center** - News, updates, and downloadable resources

## Quick Start

### Prerequisites
- Node.js 14+
- npm (Node Package Manager)

### Installation

1. Navigate to the project directory:
```bash
cd catema-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run serve
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

```
catema-website/
├── index.html          # Main website (all pages)
├── serve.mjs          # Local development server
├── screenshot.mjs     # Screenshot capture tool
├── package.json       # Dependencies and scripts
├── README.md          # This file
└── screenshots/       # Auto-generated screenshots
```

## Pages

### 1. **Home**
- Hero section with brand messaging
- Key benefits and why choose CATEMA
- Featured services
- Call-to-action buttons

### 2. **About Us**
- Mission and vision statements
- Core values
- Leadership team information
- Company background

### 3. **Services**
- Export Management & Logistics
- Trade Compliance & Regulations
- Market Access & Business Development
- Trade Training & Capacity Building
- Supply Chain Optimization
- Digital Trade Solutions
- Consultation buttons for each service

### 4. **Caribbean Trade House**
- Mission and purpose
- Service facilities
- Membership benefits
- Application option

### 5. **Media**
- Latest news articles
- Resources and publications
- Downloadable PDFs
- Newsletter subscription

### 6. **Contact**
- Contact information (address, phone, email)
- Inquiry form with validation
- Success message on submission
- Multiple inquiry type options

## Customization

### Updating Brand Colors

Edit the `:root` variables in the `<style>` section:

```css
:root {
    --primary: #003d7a;              /* Main brand color */
    --primary-light: #0055a8;        /* Lighter shade */
    --primary-dark: #002447;         /* Darker shade */
    --secondary: #d4a574;            /* Accent color */
    --accent: #f39c12;               /* Additional accent */
    --success: #27ae60;              /* Success state */
}
```

### Adding Company Information

1. Update company details in contact section
2. Modify text content in each page
3. Add real logo by replacing the "CATEMA" text in the header

### SEO Updates

Update meta tags in the `<head>` section:
- `description` - Page meta description
- `keywords` - Relevant keywords
- `author` - Author information
- `title` - Page title

## Development Server

The development server runs on `http://localhost:3000` and:
- Serves all files from the project root
- Supports hot refresh (reload the page to see changes)
- Serves appropriate MIME types for all file types

## Screenshots

To capture a screenshot of the website:

```bash
node screenshot.mjs http://localhost:3000
```

Screenshots are saved to the `screenshots/` directory.

## Deployment Options

### **1. Static Hosting (Recommended)**
- **Netlify** - Drag & drop deployment
- **Vercel** - Git integration, automatic deployments
- **GitHub Pages** - Free hosting from GitHub
- **AWS S3 + CloudFront** - Enterprise solution

### **2. Traditional Hosting**
- Upload files to web hosting provider via FTP/SFTP
- No database required - purely static files
- Works on any standard web server (Apache, Nginx)

### **3. Node.js Hosting**
- **Heroku** - Easy deployment with `serve.mjs`
- **DigitalOcean** - Virtual private server
- **AWS EC2** - Cloud infrastructure
- **Railway.app** - Modern Node hosting

### **Quick Deployment Steps (Example: Netlify)**

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build and deploy:
```bash
netlify deploy --prod --dir=.
```

## Contact Information Template

Replace placeholder contact info with actual CATEMA details:
- **Email**: info@catema.org
- **Phone**: +1 (868) 625-TRADE
- **Address**: Caribbean Trade House, Port of Spain, Trinidad and Tobago

## Performance Optimization

The website includes:
- Inline CSS for faster loading
- Tailwind CSS via CDN
- Minimal JavaScript (form handling and page navigation)
- Responsive images via Tailwind utilities
- Optimized font loading

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility Features

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus visible states on all interactive elements
- Sufficient color contrast ratios
- Responsive text sizing

## Next Steps

1. ✅ Review website structure and design
2. ⏳ Add actual company logo and images
3. ⏳ Integrate contact form with backend email service
4. ⏳ Add real company information and team photos
5. ⏳ Set up PDF downloads with actual documents
6. ⏳ Configure domain name
7. ⏳ Deploy to production hosting
8. ⏳ Set up SSL/HTTPS certificate
9. ⏳ Analytics and monitoring setup
10. ⏳ Launch marketing campaign

## Technical Stack

- **Frontend**: HTML5, CSS3 (Tailwind CSS)
- **Styling**: Inline CSS + Tailwind CSS CDN
- **Interactivity**: Vanilla JavaScript
- **Development**: Node.js (serve.mjs)
- **Screenshots**: Puppeteer

## License

ISC

## Support

For questions or customization needs, contact CATEMA directly through the website contact form.

---

**Last Updated**: May 2026
**Website Version**: 1.0.0
