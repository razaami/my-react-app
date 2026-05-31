# 📄 CV Generator

A clean, professional **Resume / CV Generator** built with React. Fill in your details, see a live preview that matches a real academic CV template, and download it as a PDF — all in the browser with zero backend.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)
![No Dependencies](https://img.shields.io/badge/Extra%20Dependencies-None-brightgreen?style=flat)

---

## ✨ Features

- **Live Preview** — CV updates in real time as you type
- **Exact Template Layout** — matches a professional academic CV format with Times New Roman typography, small-caps section headers, and proper two-column date/location alignment
- **5 Sections** — Personal Info, Education, Experience, Projects, Technical Skills
- **Multiple Entries** — add or remove as many education, experience, or project entries as needed
- **Bullet Point Editor** — add, edit, and remove bullet points per entry
- **PDF Download** — opens a clean print window with proper formatting; save as PDF from the browser print dialog
- **Print-safe** — borders and section dividers render correctly in print (uses `print-color-adjust: exact`)
- **Zero extra dependencies** — only uses React (`useState`, `useRef`)

---

## 🖼️ Preview

```
┌─────────────────────┬──────────────────────────────────────┐
│   FORM (5 tabs)     │         LIVE CV PREVIEW              │
│                     │                                      │
│  Personal           │   YOUR NAME                          │
│  Education          │   phone / email / linkedin / github  │
│  Experience    →    │                                      │
│  Projects           │   EDUCATION ─────────────────────    │
│  Skills             │   Institution          Location      │
│                     │   Degree               Date – Date   │
│  [↓ Download PDF]   │                                      │
└─────────────────────┴──────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- A React project (Vite, Create React App, or similar)

### Installation

1. Clone the repository or copy `CVGenerator.jsx` into your project:

```bash
git clone https://github.com/yourusername/cv-generator.git
```

2. Copy the component into your project:

```
your-project/
└── src/
    └── components/
        └── CVGenerator.jsx   ← place it here
```

3. Import and use it in `App.jsx`:

```jsx
import CVGenerator from './components/CVGenerator';

function App() {
  return <CVGenerator />;
}

export default App;
```

4. Run your project:

```bash
npm run dev
```

That's it — no `npm install` needed for extra packages.

---

## 🗂️ Project Structure

```
cv-generator/
├── src/
│   ├── components/
│   │   └── CVGenerator.jsx    # Main component (form + preview + print)
│   ├── App.jsx
│   └── main.jsx
├── public/
├── package.json
└── README.md
```

All logic lives inside a single `CVGenerator.jsx` file:

| Section | Description |
|---|---|
| `defaultData` | Initial empty state for all CV fields |
| `PRINT_STYLES` | CSS injected into the print window for PDF output |
| `CVPreview` | The live right-side CV preview component |
| `BulletEditor` | Reusable bullet point add/edit/remove UI |
| `CVGenerator` | Main app — form tabs, state management, download handler |
| `buildPrintHTML()` | Builds clean semantic HTML for the print window |

---

## 📋 How to Use

### 1. Fill in Personal Info
Enter your name, phone, email, LinkedIn, and GitHub in the **Personal** tab.

### 2. Add Education
Switch to the **Education** tab. Fill in institution, degree, location, and dates. Click **+ Add Education** to add multiple entries.

### 3. Add Experience
Go to the **Experience** tab. Enter your job title, company, location, and dates. Use the bullet editor to add your responsibilities and achievements.

### 4. Add Projects
In the **Projects** tab, enter your project name, tech stack (shown in italics next to the name), dates, and bullet points.

### 5. Add Skills
In the **Skills** tab, fill in Languages, Frameworks, and Developer Tools as comma-separated lists.

### 6. Download as PDF
Click **↓ Download / Print PDF**. A new window opens with a clean version of your CV.
- In the print dialog, choose **Save as PDF**
- Set margins to **Minimum** or **None** for best results

---

## 🎨 CV Template Format

The generated CV follows this exact layout:

```
                        YOUR NAME
         phone / email / linkedin.com/in/... / github.com/...

EDUCATION ──────────────────────────────────────────────────────
University Name                                   City, Country
  Bachelor of Science in XYZ                   Jan 2020 – Dec 2024

EXPERIENCE ─────────────────────────────────────────────────────
Job Title                                       June 2023 – Sep 2023
  Company Name                                       City, Country
  - Bullet point one
  - Bullet point two

PROJECTS ───────────────────────────────────────────────────────
Project Name / Tech, Stack, Used
June 2023 – Aug 2023
  - What the project did
  - Key technical achievement

TECHNICAL SKILLS ───────────────────────────────────────────────
Languages: Python, C++, JavaScript, SQL
Frameworks: React, PyTorch, Django
Developer Tools: GitHub, VS Code, Jupyter
```

Typography: **Times New Roman**, section headers in **small-caps**, bold for institution/title names, italic for degrees/companies.

---

## 🛠️ Customization

### Change bullet indentation
In `CVGenerator.jsx`, find the bullet `<ul>` tags in the `CVPreview` component:
```jsx
<ul style={{ margin: "2px 0 0 20px", padding: 0, listStyle: "none" }}>
```
Change `20px` to `0` for flush-left bullets, or any value for custom indentation.

Also update the matching print CSS in `PRINT_STYLES`:
```css
.cv-bullets { margin: 2px 0 6px 20px; padding: 0; }
```

### Change fonts
In `CVPreview`, update the `fontFamily` in the `base` style object:
```jsx
fontFamily: "'Times New Roman', Times, serif",
```

### Add a new section
1. Add the field(s) to `defaultData`
2. Add a new tab in the `TABS` array
3. Render form inputs in the form panel
4. Render the output in `CVPreview`
5. Add the print HTML in `buildPrintHTML()`

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you'd like to change.

1. Fork the repo
2. Create your branch (`git checkout -b feature/add-summary-section`)
3. Commit your changes (`git commit -m 'Add summary section'`)
4. Push to the branch (`git push origin feature/add-summary-section`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙋‍♂️ Author

**Subtain Ul Hassan**
- LinkedIn: [linkedin.com/in/SubtainUlHassan](https://linkedin.com/in/SubtainUlHassan)
- GitHub: [github.com/subtainshabir](https://github.com/subtainshabir)

---

> Built with React · No backend · No extra dependencies · Prints clean PDFs