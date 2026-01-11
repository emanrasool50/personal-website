# Personal Website

Personal website for **Eman Rasool**, Computer Science student at Bryn Mawr College.

## About

This is a professional, single-page portfolio website showcasing my academic background, interests in technology and finance, and projects. The site serves as my online presence for recruiters, professors, and peers.

## Technologies Used

- **HTML5** - Semantic markup structure
- **CSS3** - Custom styling with flexbox layouts and responsive design
- **JavaScript** - Smooth scrolling and interactive navigation
- **Google Fonts** - Inter font family
- **GitHub Pages** - Static site hosting

## Features

- Responsive design (mobile, tablet, desktop)
- Fixed navigation bar with smooth scrolling
- Active section highlighting
- Professional forest green color scheme
- Accessible and semantic HTML
- Clean, well-commented code
- Ready for future expansion

## Sections

1. **Hero** - Introduction with name, subtitle, and call-to-action
2. **About** - Professional background and interests
3. **Interests** - Technology and Finance focus areas
4. **Projects** - Placeholder for future project showcases
5. **Resume** - Placeholder for resume download
6. **Contact** - Email and social media links
7. **Footer** - Copyright and affiliation

## Local Development

### Option 1: Direct File Opening
Simply open `index.html` in your web browser.

### Option 2: VS Code Live Server (Recommended)
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. The site will open at `http://localhost:5500`

This method provides automatic refresh when you make changes.

## File Structure

```
personal-website/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All styling
├── js/
│   └── script.js           # JavaScript functionality
├── assets/
│   └── .gitkeep           # Placeholder for future assets
└── README.md              # This file
```

## Deployment

This website is deployed using **GitHub Pages**.

**Live Site:** `https://emanrasool50.github.io/personal-website/`

### Deploying Updates

1. Make your changes locally
2. Test thoroughly
3. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push origin main
   ```
4. GitHub Pages will automatically rebuild (1-2 minutes)

## Future Enhancements

### Planned Additions:
- [ ] Add real project cards with descriptions and links
- [ ] Upload resume PDF to assets folder
- [ ] Add GitHub and LinkedIn profile links
- [ ] Add profile photo
- [ ] Include project screenshots/images

### Potential Features:
- [ ] Contact form with email integration
- [ ] Blog section for technical writing
- [ ] Project filtering by category
- [ ] Dark mode toggle
- [ ] Fade-in animations on scroll
- [ ] Mobile hamburger menu

## Making Updates

### Adding a Real Project
1. Open `index.html`
2. Find a project card in the Projects section
3. Replace the placeholder text:
   - Update the `<h3>` with your project title
   - Update the `<p>` with your project description
   - Remove or update the "Coming Soon" badge
4. Optionally add project links:
   ```html
   <div class="project-links">
       <a href="github-repo-url" target="_blank">View Code</a>
       <a href="live-demo-url" target="_blank">Live Demo</a>
   </div>
   ```

### Adding Your Resume
1. Save your resume as `eman-rasool-resume.pdf`
2. Place it in the `assets/` folder
3. Open `index.html` and find the resume button
4. Update it to:
   ```html
   <a href="assets/eman-rasool-resume.pdf" class="resume-button" download>Download Resume</a>
   ```
5. In `css/styles.css`, uncomment the active button styles (lines indicated in comments)

### Adding Social Links
1. Open `index.html`
2. Find the Contact section
3. Replace the disabled `<div>` elements with active `<a>` links:
   ```html
   <a href="https://github.com/yourusername" class="contact-link" target="_blank">
       <span class="contact-icon">💻</span>
       <span class="contact-label">GitHub</span>
       <span class="contact-value">@yourusername</span>
   </a>
   ```

## Browser Compatibility

Tested and working on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Credits

**Built by:** Eman Rasool
**Institution:** Bryn Mawr College
**Contact:** erasool@brynmawr.edu

## License

This is a personal project. Feel free to use the structure as inspiration for your own website.

---

**Last Updated:** January 2026
