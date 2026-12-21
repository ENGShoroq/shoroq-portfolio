# Shoroq Hamada — Personal Portfolio Website (Static Architecture)

A clean, responsive, bilingual (**English / Arabic RTL**) personal portfolio website preserving your Warm Cream (`#FFF1E5`), Deep Plum (`#391A2C`), Soft Dusty Pink (`#E9C8DF`), and Soft Lavender (`#D9C6EC`) design system.

---

## 📁 Project Folder Structure

```text
shoroq-portfolio/
├── index.html                  # Main website page (open directly or with VS Code Live Server)
├── css/
│   └── style.css               # All styles, colors, typography, RTL rules, and animations
├── js/
│   ├── portfolio-data.js       # ⭐ EDIT ALL YOUR CONTENT HERE (Projects, Certs, Skills, Links)
│   └── main.js                 # Interactive logic (Case Study page, Lightbox, Language toggle)
└── images/
    ├── profile/                # Place your personal photo here (e.g. my-photo.jpg)
    ├── projects/               # Place project covers & screenshots here
    └── certificates/           # Place certificate scans here
```

---

## 💻 1. How to Run the Website in VS Code

Because the website uses a clean static architecture with no backend or database required:
1. Unzip `shoroq-portfolio.zip` and open the `shoroq-portfolio` folder in **VS Code** (`File -> Open Folder`).
2. **Option A (Recommended)**: Install the **Live Server** extension in VS Code, right-click `index.html`, and click **"Open with Live Server"**.
3. **Option B (Direct)**: Simply double-click `index.html` to open it in Chrome, Edge, or Safari.

---

## ✏️ 2. How to Add or Edit Content in VS Code (`js/portfolio-data.js`)

All website text, projects, case studies, certificates, and links are stored inside **`js/portfolio-data.js`**:

### A. Adding Your Personal Photo & Social Links
1. Copy your photo into `images/profile/my-photo.jpg`.
2. Open `js/portfolio-data.js` and update `profile`:
   ```javascript
   profile: {
     logoInitials: "SH.",
     profileImage: "./images/profile/my-photo.jpg",
     email: "shoroq.hamada@gmail.com",
     socialLinks: {
       linkedin: "https://linkedin.com/in/your-link",
       github: "https://github.com/your-username",
       behance: "https://behance.net/your-username",
       khamsat: "https://khamsat.com/user/your-username"
     },
   ```

### B. Adding a New Project & Case Study
1. Place your project cover image and screenshots in `images/projects/` (for example `images/projects/farah-cover.png` and `images/projects/farah-1.png`).
2. Open `js/portfolio-data.js`, scroll to `projects: [ ... ]`, and duplicate any project object:
   ```javascript
   {
     id: "my-new-app",
     filterCategory: "flutter", // "uiux" or "flutter"
     hasUiUx: true,
     hasFlutter: true,
     theme: "pink", // "pink" or "lavender"
     coverImage: "./images/projects/my-new-app-cover.png",
     screenshots: [
       {
         image: "./images/projects/screen-1.png",
         captionEn: "Home Screen UI",
         captionAr: "واجهة الشاشة الرئيسية"
       }
     ],
     tools: ["Figma", "Flutter", "Dart", "BLoC / Cubit"],
     behanceUrl: "https://behance.net/...",
     githubUrl: "https://github.com/...",
     liveUrl: "",
     en: { ... },
     ar: { ... }
   }
   ```

### C. Adding a New Certificate
1. Place your certificate image inside `images/certificates/` (e.g. `images/certificates/ibm-flutter.png`).
2. In `js/portfolio-data.js`, scroll to `certificates: [ ... ]` and set `certificateImage: "./images/certificates/ibm-flutter.png"`.

---

## 🚀 3. How to Deploy & Publish Online for Free

- **GitHub Pages**:
  1. Create a new repository on GitHub and push the contents of `shoroq-portfolio/`.
  2. Go to **Settings → Pages**, select Branch: `main` and Folder: `/ (root)`, and click **Save**.
- **Netlify Drop (Fastest — 30 Seconds)**:
  1. Go to `https://app.netlify.com/drop`.
  2. Drag and drop the `shoroq-portfolio` folder onto the page to get a permanent live HTTPS link immediately.
