# How to Add Content to Your Portfolio

Since your portfolio is a static web application, the most reliable way to add new content permanently is to update the code or data files directly. 

Here is a guide for each section:

## 1. Adding Certificates & Achievements
**File:** `src/app/certificates/page.tsx`

The data for certificates is stored in a list called `demoCertificates` near the top of the file (around line 67).

To add a new certificate, simply add a new block to the list:

```typescript
{
  id: "unique-id-here",           // Give it a unique ID (e.g., "c5")
  title: "Certificate Name",      // e.g., "Advanced Python"
  org: "Issuing Organization",    // e.g., "Coursera"
  category: "Category Name",      // e.g., "Data Science"
  issued: "YYYY-MM-DD",           // Date
  image: "https://link-to-image", // Optional: Image URL
  url: "https://link-to-cert",    // Optional: Link to certificate
},
```

Similarly, you can add:
- **Hackathons:** Update `demoHackathons` (around line 110).
- **Coding Stats:** Update `demoCodingStats` (around line 140).
- **Awards:** Update `demoAwards` (around line 147).

---

## 2. Adding Projects
**File:** `src/data/projects.json`

Your projects are loaded from this JSON file. To add a project, open `src/data/projects.json` and add a new entry inside the square brackets `[]`:

```json
{
  "id": "new-project-id",
  "title": "My New AI Project",
  "category": "Deep Learning",
  "type": "Major",
  "description": "A detailed description of what this project does...",
  "technologies": ["Python", "TensorFlow", "React"],
  "achievements": ["Won 1st place", "Published paper"],
  "videoUrl": "",
  "sourceUrl": "https://github.com/...",
  "liveUrl": "https://...",
  "featured": true,
  "isNew": true
}
```

*Note: You can also use the "Add Project" button on the website, but currently, that saves to your browser's local storage. Editing this file ensures it's visible to everyone permanently.*

---

## 3. Adding Experience
**File:** `src/app/experience/page.tsx`

Look for the `initialExperiences` array near the top of the file. Add a new object like this:

```typescript
{
  id: "exp-new",
  role: "Senior Engineer",
  company: "Tech Corp",
  location: "Remote",
  period: "Jan 2026 - Present",
  description: "Working on cutting-edge AI systems...",
  technologies: ["React", "Node.js"],
  achievements: ["Improved performance by 50%"]
},
```

---

## 4. Adding Skills
**File:** `src/app/skills/page.tsx`

Look for `initialSkills` (around line 12). Add your skills to the specific category lists:

```typescript
"Generative AI": [
  "ChatGPT", 
  "Gemini", 
  "New Skill Here" // Add comma and your new skill
],
```

---

## 5. Changing Profile Info (Home/About/Contact)
- **Home Page:** `src/app/page.tsx` (Update the "Hi, I'm..." text).
- **About Page:** `src/app/about/page.tsx` (Update bio text).
- **Contact:** `src/components/Footer.tsx` (Update email/social links).
