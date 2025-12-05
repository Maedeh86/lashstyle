# Lash Stylist Website

Welcome to your professional lash stylist booking website! This is a complete multi-page application with booking functionality, gallery, and more.

## 📁 Project Structure

```
my-first-ai-project/
├── index.html           # Home page with video background
├── about.html           # About Us page with team info
├── gallery.html         # Gallery with photos and videos
├── booking.html         # Booking/reservation form
├── contact.html         # Contact page with form
├── styles.css           # Shared styles for all pages
├── index.js             # JavaScript for booking functionality
├── images/              # Folder for your photos
├── videos/              # Folder for your videos
└── README.md            # This file
```

## 🎬 Adding Your Own Videos

### For the Hero Background Video (Home Page):
1. Record or obtain a video of your lash work or studio
2. Name it `hero-background.mp4`
3. Place it in the `videos/` folder
4. The video will automatically play in the background when users open your website

### For the Gallery Videos:
Add these videos to the `videos/` folder:
- `lash-application.mp4` - Video showing lash application process
- `volume-technique.mp4` - Volume lash technique demonstration
- `studio-tour.mp4` - Virtual tour of your studio
- `before-after.mp4` - Before and after transformations

**Video Tips:**
- Keep videos under 30MB for faster loading
- Use MP4 format (H.264 codec) for best browser compatibility
- Recommended resolution: 1920x1080 or 1280x720
- Keep videos short (30-60 seconds) for better engagement

## 📸 Adding Your Own Images

### For Gallery Photos:
To replace the placeholder emojis with real images:

1. **Save your images** in the `images/` folder with descriptive names like:
   - `classic-lashes-1.jpg`
   - `volume-lashes-2.jpg`
   - `studio-entrance.jpg`
   - `treatment-room.jpg`
   - etc.

2. **Update gallery.html**: Find the gallery items and replace the emoji placeholders:

**Before:**
```html
<div class="gallery-item" data-category="lashes">
    <div class="gallery-image">👁️✨</div>
    <div class="gallery-overlay">
        <h3>Classic Lashes</h3>
        <p>Natural and elegant</p>
    </div>
</div>
```

**After:**
```html
<div class="gallery-item" data-category="lashes">
    <img src="images/classic-lashes-1.jpg" alt="Classic Lashes" style="width: 100%; height: 100%; object-fit: cover;">
    <div class="gallery-overlay">
        <h3>Classic Lashes</h3>
        <p>Natural and elegant</p>
    </div>
</div>
```

### For Team Photos:
In `about.html`, replace the team member photo placeholders:

**Before:**
```html
<div class="team-photo">👩‍💼</div>
```

**After:**
```html
<div class="team-photo">
    <img src="images/team-sarah.jpg" alt="Sarah Johnson" style="width: 100%; height: 100%; object-fit: cover;">
</div>
```

## ⚙️ Customizing Your Information

### Update Contact Information:
Edit these files to add your real business information:

1. **All pages** (look for these sections in the footer):
   - Phone: `(555) 123-4567`
   - Email: `info@lashstylist.com`
   - Address: `123 Beauty Lane, Suite 200, Your City, ST 12345`
   - Instagram: `@lashstylist`

2. **about.html** - Update team member names, roles, and descriptions

3. **booking.html** - Update workshop information and services/prices if needed

### Update Business Hours:
Find the hours sections in `index.html`, `contact.html`, and update:
```html
<p>Monday - Friday: 9am - 7pm</p>
<p>Saturday: 10am - 6pm</p>
<p>Sunday: Closed</p>
```

### Update Services and Prices:
In `index.html` and `booking.html`, find the services section and update:
```html
<option value="classic">Classic Lashes - $80 (2 hours)</option>
```

## 🚀 How to Run Your Website

### Option 1: Open Directly
Double-click on `index.html` to open in your browser

### Option 2: Use a Local Server (Recommended for videos)
```bash
# If you have Python installed:
python -m http.server 8000

# Then open: http://localhost:8000
```

### Option 3: Deploy Online
To make your website public:
1. **GitHub Pages** (Free)
   - Create a GitHub account
   - Upload your project
   - Enable GitHub Pages in settings

2. **Netlify** (Free)
   - Drag and drop your project folder
   - Get a free subdomain

3. **Your Own Domain**
   - Purchase hosting (Bluehost, HostGator, etc.)
   - Upload files via FTP

## 📱 Features

✅ Multi-page website with navigation
✅ Video background on home page
✅ Video gallery section
✅ Booking/reservation form with validation
✅ Contact form
✅ Mobile-responsive design
✅ Beautiful pink/rose theme
✅ Service listings with prices
✅ About us with team section
✅ Location and contact information
✅ Social media links

## 🎨 Customizing Colors

To change the color scheme, edit `styles.css` and look for these color codes:
- `#d81b60` - Main pink color
- `#f8bbd0` - Light pink
- `#fce4ec` - Very light pink

Replace them with your brand colors.

## 📋 Booking Data

All bookings are saved in the browser's localStorage. To view bookings:
1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Type: `getAllBookings()`
4. Press Enter

**Note:** For a real business, you'll want to connect this to a backend service or use a third-party booking system like Calendly, Acuity, or Square Appointments.

## 🆘 Need Help?

If you need to make changes:
1. Open the HTML files in a text editor (VS Code, Sublime Text, Notepad++)
2. Find the section you want to change
3. Edit the text
4. Save and refresh your browser

## 📝 To-Do for Production:

- [ ] Add your real contact information
- [ ] Replace placeholder images with your photos
- [ ] Add your videos to the videos folder
- [ ] Update team member information
- [ ] Verify all service prices and descriptions
- [ ] Test booking form
- [ ] Set up email notifications for bookings (requires backend)
- [ ] Add Google Maps embed for location
- [ ] Connect social media links
- [ ] Optimize images for web (compress them)
- [ ] Add favicon (website icon)
- [ ] Test on mobile devices

## 🎉 You're All Set!

Your lash stylist website is ready to go. Add your personal content and deploy it online to start accepting bookings!
