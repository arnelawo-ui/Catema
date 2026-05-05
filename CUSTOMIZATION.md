# CATEMA Website - Customization Guide

## Quick Customization (Find & Replace in index.html)

### 1. Contact Information
Find and replace with actual CATEMA details:

```
OLD → NEW

"Caribbean Trade House"
"Port of Spain"
"Trinidad and Tobago"
↓
[Your actual office address]

"+1 (868) 625-TRADE"
"(625-8723)"
↓
[Your actual phone number]

"info@catema.org"
"services@catema.org"
↓
[Your actual email addresses]
```

### 2. Brand Colors

Find these CSS variables in the `<style>` section and replace:

```css
:root {
    --primary: #003d7a;              /* Main brand color - CHANGE THIS */
    --primary-light: #0055a8;        /* Lighter version */
    --primary-dark: #002447;         /* Darker version */
    --secondary: #d4a574;            /* Accent color - CHANGE THIS */
    --accent: #f39c12;               /* Additional accent */
    --success: #27ae60;              /* Success state */
}
```

**How to get the right colors:**
1. Open CATEMA documents in image viewer
2. Use color picker tool (online: colorpicker.com)
3. Note hex color code
4. Replace in CSS above

---

## Section-by-Section Customization

### HEADER - Logo
```html
Current:
<div class="logo">CATEMA</div>

Replace with:
<div class="logo">
  <img src="path/to/logo.png" alt="CATEMA Logo" style="height: 40px;">
</div>
```

---

### HOME PAGE

#### Hero Section
```html
Find:
<h1>Excellence in Caribbean Trade</h1>
<p>CATEMA - Your Partner in Global Caribbean Commerce. Connecting businesses, expertise, and opportunities across the Caribbean and beyond.</p>

Replace with your brand messaging
```

#### Why Choose CATEMA Section
```html
Find the three cards:
- Global Reach
- Expert Guidance  
- Growth Focus

Replace descriptions with actual benefits. Edit under each <h3>:
<p>Your benefit description here</p>
```

#### Featured Services
```html
Find:
- "Export Management"
- "Trade Compliance"

Replace with your top 2 services and descriptions
```

---

### ABOUT US PAGE

#### Mission Statement
```html
Find:
<p style="line-height: 1.8; color: var(--text-light);">
  To facilitate and promote international trade for Caribbean businesses...
</p>

Replace with CATEMA's actual mission statement
```

#### Vision Statement
```html
Find:
<p style="line-height: 1.8; color: var(--text-light);">
  To be the leading Caribbean trade organization...
</p>

Replace with CATEMA's actual vision statement
```

#### Core Values
```html
Find the four value cards:
- Excellence
- Integrity
- Collaboration
- Innovation

Replace with CATEMA's actual values. Edit the <p> under each:
<p style="text-align: center;">Your value description</p>
```

#### Leadership Team
```html
Find three team member cards, e.g.:
<h3>Leadership Position</h3>
<p style="font-size: 14px; color: var(--secondary);">Chief Executive Officer</p>
<p style="color: var(--text-light); font-size: 14px;">Contact CATEMA for leadership details</p>

Replace with actual team member names and details:
<h3>John Smith</h3>
<p style="font-size: 14px; color: var(--secondary);">Chief Executive Officer</p>
<p style="color: var(--text-light); font-size: 14px;">20+ years in Caribbean trade</p>

To add team photos:
<div style="width: 120px; height: 120px; background: url('path/to/photo.jpg') center/cover; border-radius: 50%; margin: 0 auto 20px;"></div>
```

---

### SERVICES PAGE

#### Update All 6 Services
```html
Find each service card:

1. 📦 Export Management & Logistics
2. 📋 Trade Compliance & Regulations  
3. 🤝 Market Access & Business Development
4. 📊 Trade Training & Capacity Building
5. 💼 Supply Chain Optimization
6. 🌐 Digital Trade Solutions

For each, replace:
- Service name
- Service description (1-2 sentences)
- The emoji (keep or replace with icon)
```

**Example Update:**
```html
Find:
<h3>Export Management & Logistics</h3>
<p>Complete export solutions including documentation, compliance, carrier selection, and shipment tracking...</p>

Replace with:
<h3>Your Service Name</h3>
<p>Your detailed service description here. Focus on benefits and unique value proposition.</p>
```

---

### CARIBBEAN TRADE HOUSE PAGE

#### Description
```html
Find:
<p style="line-height: 1.8; margin-bottom: 20px;">
  The Caribbean Trade House is CATEMA's flagship initiative...
</p>

Replace with actual Trade House description
```

#### Services & Facilities
```html
Find the 6 cards:
- Shared Office Spaces
- Resource Library
- Networking Events
- Advisory Services
- Digital Platform
- Training & Workshops

Update descriptions for each service/facility offered
```

#### Membership Benefits
```html
Find the checklist with 6 items starting with ✓

Replace each benefit description:
✓ Priority access to trade opportunities and market leads
↓
✓ [Your actual membership benefit]
```

#### Membership Application
```html
To add membership pricing, find:
<button class="btn-primary" onclick="showPage('contact')">Apply for Membership</button>

Can replace with link to detailed membership page or pricing table
```

---

### MEDIA PAGE

#### News Articles
```html
Find the three article cards:

Article 1:
<p style="font-size: 12px; color: var(--secondary); margin-bottom: 8px;">May 1, 2026</p>
<h3>CATEMA Launches New Digital Trade Platform</h3>
<p style="color: var(--text-light); margin-bottom: 15px;">Revolutionary platform streamlines export processes...</p>

Replace:
- Date (update to current date)
- Headline (your news story)
- Description (2-3 sentence summary)
- Link (optional, currently goes to #)

Repeat for Articles 2 and 3
```

#### Download Resources
```html
Find 6 resource cards:

Example:
<h3 style="display: flex; gap: 10px; align-items: center;">
  <span style="font-size: 24px;">📄</span>
  CATEMA Services Brochure 2026
</h3>

To add actual PDF downloads:
1. Upload PDF files to your server
2. Change button:
   FROM: <button class="btn-primary" style="...">Download PDF</button>
   TO: <a href="path/to/file.pdf" class="btn-primary">Download PDF</a>
   
3. Or create download links:
   <a href="/pdfs/services-brochure.pdf" download="CATEMA-Services-Brochure.pdf">Download PDF</a>
```

---

### CONTACT PAGE

#### Contact Information Cards
```html
Find:
Caribbean Trade House
Port of Spain
Trinidad and Tobago

+1 (868) 625-TRADE
(625-8723)
Available Monday-Friday

info@catema.org
services@catema.org

Replace all with actual contact details
```

#### Contact Form
The contact form is already functional. To connect to email:

**Option 1: FormSpree (Easiest)**
```html
Find:
<form onsubmit="handleFormSubmit(event)">

Replace with:
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">

Steps:
1. Go to https://formspree.io
2. Sign up for free account
3. Create new form
4. Get your form ID (e.g., xyzabc123)
5. Replace YOUR_FORM_ID above
```

**Option 2: Custom Backend**
Update the form submission handler:
```javascript
Find in <script> section:
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Currently just shows success message
    // Replace with your backend endpoint:
    
    const formData = new FormData(event.target);
    fetch('https://your-backend.com/submit-form', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        // Show success message
        const formMessage = document.getElementById('form-message');
        formMessage.style.display = 'block';
        // ... rest of logic
    });
}
```

#### Inquiry Types
```html
Current dropdown options:
- Services Inquiry
- Membership Information
- Trade House Details
- Training Programs
- Partnership Opportunity
- General Inquiry

Keep or modify to match your needs:
<select id="inquiry-type" name="inquiry-type" required>
    <option value="">Select an option</option>
    <option value="services">Your Option 1</option>
    <option value="membership">Your Option 2</option>
    <!-- etc -->
</select>
```

---

### FOOTER

#### Quick Links
```html
Find the footer section with:
- Services
- About Us
- Trade House
- Contact

These are navigation links and already work. No changes needed.
```

#### Social Media Links
```html
Find:
<a href="#" style="...display: flex;...">f</a>
<a href="#" style="...">🐦</a>
<a href="#" style="...">📷</a>
<a href="#" style="...">in</a>

Replace "#" with actual social media URLs:
<a href="https://facebook.com/catema" style="...">f</a>
<a href="https://twitter.com/catema" style="...">🐦</a>
<a href="https://instagram.com/catema" style="...">📷</a>
<a href="https://linkedin.com/company/catema" style="...">in</a>
```

#### Copyright
```html
Find:
© 2026 CATEMA - Caribbean Trade and Export Management Agency. All rights reserved.

Update year if needed, add links to Privacy/Terms:
© 2026 CATEMA. <a href="/privacy">Privacy Policy</a> | <a href="/terms">Terms of Service</a>
```

---

## Adding New Sections

### To Add a New Service Card:

1. Find the Services page section in the code
2. Copy an existing service card:
```html
<div class="card">
    <div class="service-icon">📦</div>
    <h3>Service Name</h3>
    <p>Service description here...</p>
    <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--border-light);">
        <button class="btn-primary btn-sm" style="padding: 8px 16px; font-size: 14px;">Action Button</button>
    </div>
</div>
```

3. Paste and customize with new service details

### To Add a New Navigation Link:

1. Find the header navigation:
```html
<nav id="nav-menu" class="hidden md:flex gap-8">
    <a href="#" onclick="showPage('home')" class="nav-link" data-page="home">Home</a>
    <!-- Add your link here -->
</nav>
```

2. Also add to mobile menu:
```html
<nav id="mobile-menu" class="hidden md:hidden bg-white border-t">
    <div class="flex flex-col">
        <!-- Add your link here -->
    </div>
</nav>
```

3. Create the corresponding page:
```html
<!-- After the existing pages, add: -->
<div id="your-page" class="page">
    <!-- Your content here -->
</div>
```

4. Update the showPage() function in the JavaScript to handle your new page

---

## Image Optimization

### Hero Section Background
To add a background image instead of gradient:
```css
Find:
.hero {
    background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%);
}

Replace with:
.hero {
    background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%), 
                url('path/to/hero-image.jpg') center/cover;
    background-blend-mode: overlay;
}
```

### Team Photos
```html
Find team member cards with:
<div style="width: 120px; height: 120px; background: linear-gradient(...); border-radius: 50%;"></div>

Replace with:
<img src="path/to/team-member.jpg" alt="Team Member Name" 
     style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover;">
```

---

## Testing Changes

After making edits:

1. **Save the file** (Ctrl+S)
2. **Refresh browser** (F5 or Ctrl+R)
3. **Clear cache** if changes don't show (Ctrl+Shift+Delete)
4. **Test on mobile** using browser DevTools (F12 → Toggle Device Toolbar → Ctrl+Shift+M)
5. **Check all navigation** - click through all pages
6. **Test form submission** with test data
7. **Verify links** - click all buttons and ensure they work

---

## Common Customizations Checklist

- [ ] Update brand colors in CSS variables
- [ ] Add company logo to header
- [ ] Update contact information (address, phone, email)
- [ ] Customize About Us (mission, vision, values)
- [ ] Update all 6 services with real details
- [ ] Add team member information and photos
- [ ] Add actual news articles to Media page
- [ ] Link actual PDF resources for download
- [ ] Update Trade House membership benefits
- [ ] Configure contact form (FormSpree or backend)
- [ ] Add social media links to footer
- [ ] Update copyright year
- [ ] Test all pages and forms
- [ ] Verify mobile responsiveness
- [ ] Check all links are working

---

## Support Resources

- **Color Picker Tool**: https://colorpicker.com
- **Image Optimization**: https://tinypng.com
- **HTML Validator**: https://validator.w3.org
- **Mobile Tester**: https://search.google.com/test/mobile-friendly
- **CSS Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS

---

**Ready to Customize! 🎨**
