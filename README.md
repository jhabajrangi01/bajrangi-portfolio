# Bajrangi Kumar Jha — Data Analyst Portfolio

Source code for my personal portfolio site. It shows the Power BI, SQL and Python projects I've built, my skills, education and certifications, and how to reach me. I'm a Data Analyst based in Noida and open to opportunities in Noida / Delhi NCR.

The site is a single page built with React and Vite. All the content (projects, skills, contact details) lives in one data file, so updating it doesn't mean touching any component code.

## Featured Projects

| Project | Tools | Repository |
| --- | --- | --- |
| **UPI Transaction Analytics Dashboard** (Jul – Aug 2026): 20,000 UPI records from 2024, tracking monthly volume, balances and success rates across major metros. 2-page Power BI report with 10 synced slicers. | Power BI, DAX, Power Query, SQL, Python | [UPI-Transaction-Analysis-PowerBI](https://github.com/jhabajrangi01/UPI-Transaction-Analysis-PowerBI) |
| **QuickCart 360: Sales Analytics** (Jun – Jul 2026): retail dashboard for regional performance, profit margins and product-level demand, with custom DAX KPIs and drill-downs. | SQL, Python, Power BI, DAX, Data Modeling | [quickcart-360-powerbi-dashboard](https://github.com/jhabajrangi01/quickcart-360-powerbi-dashboard) |
| **Sales Data & CLV Analysis** (May – Jun 2026): 4-page dashboard over 3,510+ transactions across 15+ cities, covering sales, customer behavior, orders, products and Customer Lifetime Value. | Python, SQL, Power BI, DAX, EDA | [Sales-Data-Analysis-PowerBI](https://github.com/jhabajrangi01/Sales-Data-Analysis-PowerBI) |

## Tech Stack

- React 19
- Vite 8 (with `@vitejs/plugin-react`)
- Plain CSS (`src/index.css`, `src/App.css`)
- Oxlint for linting

## Project Structure

```
bajrangi-portfolio/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── profile.jpg          # profile photo shown in the hero section
├── src/
│   ├── assets/              # hero.png, react.svg, vite.svg (not used by the code right now)
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx     # project cards, category filter, "Key Work" modal
│   │   ├── Skills.jsx
│   │   ├── Education.jsx    # education + certifications
│   │   └── Contact.jsx
│   ├── data/
│   │   └── portfolioData.js # all site content lives here
│   ├── App.jsx              # page layout: Navbar + Hero, Projects, Skills, Education, Contact
│   ├── App.css
│   ├── index.css            # colors, fonts, base styles
│   └── main.jsx             # React entry point
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Running Locally

Install dependencies:

```bash
npm install
```

Start the dev server (Vite prints the local URL, usually `http://localhost:5173`):

```bash
npm run dev
```

Create a production build in `dist/`:

```bash
npm run build
```

Other scripts:

```bash
npm run preview   # serve the production build locally
npm run lint      # run Oxlint
```

## Updating the Site

Almost everything is edited in [`src/data/portfolioData.js`](src/data/portfolioData.js).

### Add or edit a project

Add an object to the `projects` array:

```js
{
  id: "my-new-project",
  title: "Project Title",
  period: "Month YYYY – Month YYYY",
  category: "Power BI",
  tools: ["Power BI", "SQL"],
  summary: "One or two sentences shown on the card.",
  highlights: [
    "Shown in the 'Key Work' popup.",
    "Add as many bullets as you need."
  ],
  githubUrl: "https://github.com/your-username/your-repo"
}
```

The filter buttons are hardcoded in `src/components/Projects.jsx` (`"All"`, `"Power BI"`, `"SQL & BI"`, `"Python & SQL"`). If you use a new `category`, add it to the `categories` array there too, otherwise the project only appears under **All**.

### Update skills

Edit `skillGroups` in `portfolioData.js`. Each group has a `title` and a list of `items`. Add a new group or add/remove items in an existing one, and the Skills section updates automatically.

### Change the profile photo

1. Replace `public/profile.jpg` with your new photo, keeping the same filename.
2. Or put the new image in `public/` under a different name and update `avatarUrl` in `profileInfo` (for example `"/my-photo.jpg"`).

Clicking the photo on the site lets you pick an image, but that is only a temporary preview in your browser. It isn't saved and disappears on refresh.

### Other content

Also in `portfolioData.js`:

- `profileInfo`: name, role, location, email, phone, GitHub and LinkedIn links, headline and subtitle
- `metrics`: the four stat cards at the top of the page
- `education` and `certifications`

A few lines of text are written directly in components, not in the data file: the "Open to Data Analyst Roles" badge in `Hero.jsx`, and the availability line (Noida / Delhi NCR) in `Contact.jsx`. Edit those files if your job search status changes.

## Contact

- Email: jhabajrangi2002@gmail.com
- LinkedIn: [bajrangi-kumar-jha](https://www.linkedin.com/in/bajrangi-kumar-jha-48aa4325a/)
- GitHub: [jhabajrangi01](https://github.com/jhabajrangi01)