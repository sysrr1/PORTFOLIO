# Managing Your Portfolio Data

Your portfolio now uses a **simple JSON file** for data storage instead of Firebase! 🎉

## How It Works

### Data Storage
- **Source File**: `src/data/projects.json` - This is your master data file
- **Browser Storage**: Data is cached in localStorage for fast loading
- **No Database**: No external database or authentication needed!

## How to Add/Edit Projects

### Method 1: Using the Web Interface (Easiest)
1. Go to http://localhost:3000/projects
2. Click **"+ Add Project"** button
3. Fill in the form and click **"Save Project"**
4. Your changes are saved instantly in the browser!

### Method 2: Edit JSON File Directly
1. Open `src/data/projects.json`
2. Add/edit projects following this structure:

```json
{
  "id": "unique-id",
  "title": "Project Name",
  "category": "Machine Learning",
  "type": "Major",
  "description": "Brief description",
  "technologies": ["Python", "TensorFlow"],
  "achievements": ["Achievement 1", "Achievement 2"],
  "sourceUrl": "https://github.com/...",
  "liveUrl": "https://...",
  "explanationUrl": "https://...",
  "featured": true
}
```

3. Save the file
4. Clear browser localStorage or refresh with Ctrl+Shift+R

## Resetting Data

If you want to reset to the original data from `projects.json`:

1. Open browser console (F12)
2. Run: `localStorage.removeItem('projects')`
3. Refresh the page

## Benefits of This Approach

✅ **No Setup Required** - Just edit a JSON file
✅ **No Authentication Issues** - No Firebase permissions to worry about
✅ **Version Controlled** - Your data is tracked in Git
✅ **Fast & Reliable** - No network calls needed
✅ **Easy Backup** - Just copy the JSON file
✅ **Portable** - Works anywhere, no cloud dependencies

## Important Notes

- Changes made via the web interface are stored in **localStorage** (browser-specific)
- To make changes permanent across all browsers, edit `src/data/projects.json`
- When you deploy, the JSON file will be the source of truth for new visitors
