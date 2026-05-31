import { useState, useRef } from "react";

// ─── Default Data ─────────────────────────────────────────────────────────────
const defaultData = {
  name: "",
  phone: "",
  email: "",
  linkedin: "",
  github: "",
  education: [
    { id: "e1", institution: "", degree: "", location: "", from: "", to: "" },
  ],
  experience: [
    { id: "x1", title: "", company: "", location: "", from: "", to: "", bullets: ["", ""] },
  ],
  projects: [
    { id: "p1", name: "", tech: "", from: "", to: "", bullets: ["", ""] },
  ],
  skills: { languages: "", frameworks: "", tools: "" },
};

function uid() { return Math.random().toString(36).slice(2, 8); }

// ─── Print Styles ─────────────────────────────────────────────────────────────
const PRINT_STYLES = `
  * { margin: 0; padding: 0; box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font-family: 'Times New Roman', Times, serif; font-size: 11pt; color: #000; background: #fff; padding: 0.6in 0.7in; }
  .cv-name { text-align: center; font-size: 22pt; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 4px; }
  .cv-contact { text-align: center; font-size: 10pt; color: #333; margin-bottom: 8px; }
  .cv-section-label { font-size: 10.5pt; font-variant: small-caps; font-weight: 700; letter-spacing: 1px; margin-top: 14px; margin-bottom: 1px; color: #000; }
  .cv-hr { border: none; border-top: 1px solid #000; margin: 0 0 6px 0; }
  .cv-row { display: flex; justify-content: space-between; align-items: baseline; }
  .cv-bold { font-weight: 700; font-size: 11pt; }
  .cv-italic { font-style: italic; font-size: 10.5pt; }
  .cv-right { text-align: right; font-size: 10.5pt; white-space: nowrap; padding-left: 8px; flex-shrink: 0; }
  .cv-right-italic { text-align: right; font-size: 10.5pt; font-style: italic; white-space: nowrap; padding-left: 8px; flex-shrink: 0; }
  .cv-date { font-size: 10.5pt; margin-bottom: 1px; }
  .cv-bullets { margin: 2px 0 6px 0px; padding: 0; }
  .cv-bullet { font-size: 10.5pt; margin-bottom: 1px; list-style: none; }
  .cv-bullet::before { content: "- "; }
  .cv-skill-row { font-size: 10.5pt; margin-bottom: 2px; }
  .cv-edu-block { margin-bottom: 6px; }
  .cv-exp-block { margin-bottom: 8px; }
  .cv-proj-block { margin-bottom: 6px; }
`;

// ─── CV Preview ───────────────────────────────────────────────────────────────
function CVPreview({ data }) {
  const base = {
    fontFamily: "'Times New Roman', Times, serif",
    fontSize: 11,
    color: "#111",
    background: "#fff",
    padding: "40px 48px",
    lineHeight: 1.5,
    width: "100%",
    minHeight: 900,
    boxSizing: "border-box",
  };

  const SH = ({ label }) => (
    <div style={{ marginTop: 14 }}>
      <div style={{ fontSize: 10.5, fontVariant: "small-caps", fontWeight: 700, letterSpacing: 1, color: "#000" }}>
        {label}
      </div>
      <div style={{ borderTop: "1px solid #000", marginTop: 1, marginBottom: 5 }} />
    </div>
  );

  const Row = ({ left, right, bold, italic, rightItalic }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <span style={{ fontWeight: bold ? 700 : 400, fontStyle: italic ? "italic" : "normal", fontSize: italic ? 10.5 : 11 }}>{left}</span>
      <span style={{ textAlign: "right", fontSize: 10.5, fontStyle: rightItalic ? "italic" : "normal", whiteSpace: "nowrap", paddingLeft: 8, flexShrink: 0 }}>{right}</span>
    </div>
  );

  return (
    <div style={base}>
      {data.name && (
        <div style={{ textAlign: "center", fontSize: 22, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>
          {data.name}
        </div>
      )}
      <div style={{ textAlign: "center", fontSize: 10, color: "#444", marginBottom: 6 }}>
        {[data.phone, data.email, data.linkedin, data.github].filter(Boolean).join(" / ")}
      </div>

      {data.education.some(e => e.institution) && (
        <>
          <SH label="Education" />
          {data.education.map((e) => !e.institution ? null : (
            <div key={e.id} style={{ marginBottom: 6 }}>
              <Row left={e.institution} right={e.location} bold />
              <Row left={e.degree} right={`${e.from}${e.to ? " – " + e.to : ""}`} italic rightItalic />
            </div>
          ))}
        </>
      )}

      {data.experience.some(e => e.title || e.company) && (
        <>
          <SH label="Experience" />
          {data.experience.map((e) => !(e.title || e.company) ? null : (
            <div key={e.id} style={{ marginBottom: 8 }}>
              <Row left={e.title} right={`${e.from}${e.to ? " – " + e.to : ""}`} bold />
              <Row left={e.company} right={e.location} italic rightItalic />
              <ul style={{ margin: "2px 0 0 0px", padding: 0, listStyle: "none" }}>
                {e.bullets.filter(Boolean).map((b, i) => (
                  <li key={i} style={{ fontSize: 10.5, marginBottom: 1 }}>- {b}</li>
                ))}
              </ul>
            </div>
          ))}
        </>
      )}

      {data.projects.some(p => p.name) && (
        <>
          <SH label="Projects" />
          {data.projects.map((p) => !p.name ? null : (
            <div key={p.id} style={{ marginBottom: 6 }}>
              <div style={{ fontSize: 11 }}>
                <span style={{ fontWeight: 700 }}>{p.name}</span>
                {p.tech && <span style={{ fontStyle: "italic" }}> / {p.tech}</span>}
              </div>
              {(p.from || p.to) && (
                <div style={{ fontSize: 10.5, marginBottom: 1 }}>{p.from}{p.to ? " – " + p.to : ""}</div>
              )}
              <ul style={{ margin: "2px 0 0 20px", padding: 0, listStyle: "none" }}>
                {p.bullets.filter(Boolean).map((b, i) => (
                  <li key={i} style={{ fontSize: 10.5, marginBottom: 1 }}>- {b}</li>
                ))}
              </ul>
            </div>
          ))}
        </>
      )}

      {(data.skills.languages || data.skills.frameworks || data.skills.tools) && (
        <>
          <SH label="Technical Skills" />
          {data.skills.languages && <div style={{ fontSize: 10.5, marginBottom: 2 }}><strong>Languages</strong>: {data.skills.languages}</div>}
          {data.skills.frameworks && <div style={{ fontSize: 10.5, marginBottom: 2 }}><strong>Frameworks</strong>: {data.skills.frameworks}</div>}
          {data.skills.tools && <div style={{ fontSize: 10.5, marginBottom: 2 }}><strong>Developer Tools</strong>: {data.skills.tools}</div>}
        </>
      )}
    </div>
  );
}

// ─── Form Helpers ─────────────────────────────────────────────────────────────
function Label({ children }) {
  return <div style={{ fontSize: 11, color: "#666", marginBottom: 3 }}>{children}</div>;
}

function Input({ label, value, onChange, placeholder, half }) {
  return (
    <div style={{ marginBottom: 9, width: half ? "calc(50% - 4px)" : "100%" }}>
      {label && <Label>{label}</Label>}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%", padding: "6px 9px", fontSize: 12.5,
          border: "1px solid #ddd", borderRadius: 6,
          background: "#fafafa", color: "#111", boxSizing: "border-box", fontFamily: "inherit",
        }}
      />
    </div>
  );
}

function TextArea({ label, value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom: 9 }}>
      {label && <Label>{label}</Label>}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={2}
        style={{
          width: "100%", padding: "6px 9px", fontSize: 12.5,
          border: "1px solid #ddd", borderRadius: 6,
          background: "#fafafa", color: "#111", boxSizing: "border-box",
          resize: "vertical", fontFamily: "inherit",
        }}
      />
    </div>
  );
}

function SectionCard({ children, onRemove, title }) {
  return (
    <div style={{ background: "#f9f9f9", border: "1px solid #e8e8e8", borderRadius: 8, padding: "14px 14px 10px", marginBottom: 12, position: "relative" }}>
      {title && <div style={{ fontSize: 11.5, fontWeight: 600, color: "#555", marginBottom: 10 }}>{title}</div>}
      {onRemove && (
        <button onClick={onRemove} style={{ position: "absolute", top: 10, right: 10, background: "none", border: "none", cursor: "pointer", color: "#c0392b", fontSize: 18, lineHeight: 1 }}>×</button>
      )}
      {children}
    </div>
  );
}

function BulletEditor({ bullets, onChange, onAdd, onRemove }) {
  return (
    <div>
      <Label>Bullet Points</Label>
      {bullets.map((b, i) => (
        <div key={i} style={{ display: "flex", gap: 4, marginBottom: 5 }}>
          <input
            value={b}
            onChange={(e) => onChange(i, e.target.value)}
            placeholder={`Point ${i + 1}`}
            style={{
              flex: 1, padding: "5px 8px", fontSize: 12,
              border: "1px solid #ddd", borderRadius: 6,
              background: "#fff", color: "#111",
            }}
          />
          <button onClick={() => onRemove(i)} style={{ padding: "4px 9px", borderRadius: 6, border: "1px solid #ddd", background: "#fff", cursor: "pointer", color: "#c0392b", fontSize: 14 }}>×</button>
        </div>
      ))}
      <button onClick={onAdd} style={{ fontSize: 11.5, padding: "3px 10px", borderRadius: 6, border: "1px dashed #bbb", background: "transparent", cursor: "pointer", color: "#666", marginTop: 2 }}>
        + Add bullet
      </button>
    </div>
  );
}

function AddMoreBtn({ onClick, label }) {
  return (
    <button onClick={onClick} style={{ fontSize: 12.5, padding: "7px 14px", borderRadius: 7, border: "1px dashed #aaa", background: "transparent", cursor: "pointer", color: "#555", width: "100%" }}>
      + {label}
    </button>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function CVGenerator() {
  const [data, setData] = useState(defaultData);
  const [tab, setTab] = useState("personal");
  const previewRef = useRef(null);

  const setField = (path, val) =>
    setData((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      path.split(".").reduce((o, k, i, a) => (i === a.length - 1 ? (o[k] = val) : o[k]), next);
      return next;
    });

  const updateArr = (section, id, field, val) =>
    setData((p) => ({ ...p, [section]: p[section].map((x) => x.id === id ? { ...x, [field]: val } : x) }));

  const updateBullet = (section, id, idx, val) =>
    setData((p) => ({
      ...p,
      [section]: p[section].map((x) =>
        x.id === id ? { ...x, bullets: x.bullets.map((b, i) => (i === idx ? val : b)) } : x
      ),
    }));

  const addBullet = (section, id) =>
    setData((p) => ({
      ...p,
      [section]: p[section].map((x) => x.id === id ? { ...x, bullets: [...x.bullets, ""] } : x),
    }));

  const removeBullet = (section, id, idx) =>
    setData((p) => ({
      ...p,
      [section]: p[section].map((x) =>
        x.id === id ? { ...x, bullets: x.bullets.filter((_, i) => i !== idx) } : x
      ),
    }));

  const addItem = (section, template) =>
    setData((p) => ({ ...p, [section]: [...p[section], { id: uid(), ...template }] }));

  const removeItem = (section, id) =>
    setData((p) => ({ ...p, [section]: p[section].filter((x) => x.id !== id) }));

  const handleDownload = () => {
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${data.name || "CV"}</title>
  <style>${PRINT_STYLES}</style>
</head>
<body>
  <div class="cv-name">${data.name || ""}</div>
  <div class="cv-contact">${[data.phone, data.email, data.linkedin, data.github].filter(Boolean).join(" / ")}</div>
  ${buildPrintHTML(data)}
</body>
</html>`);
    win.document.close();
    setTimeout(() => win.print(), 400);
  };

  const TABS = [
    { id: "personal", label: "Personal" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
  ];

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#e8e8e8", overflow: "hidden" }}>

      {/* ── LEFT PANEL ── */}
      <div style={{ width: 360, flexShrink: 0, display: "flex", flexDirection: "column", background: "#fff", borderRight: "1px solid #e0e0e0", overflow: "hidden" }}>

        {/* Header + Tabs */}
        <div style={{ padding: "14px 16px 0", borderBottom: "1px solid #eee" }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: "#111", marginBottom: 10 }}>CV Generator</div>
          <div style={{ display: "flex", overflowX: "auto" }}>
            {TABS.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                padding: "7px 11px", fontSize: 12, fontWeight: tab === t.id ? 600 : 400,
                border: "none", borderBottom: tab === t.id ? "2px solid #111" : "2px solid transparent",
                background: "transparent", cursor: "pointer",
                color: tab === t.id ? "#111" : "#777", whiteSpace: "nowrap",
              }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 16px 24px" }}>

          {tab === "personal" && (
            <>
              <Input label="Full Name" value={data.name} onChange={(v) => setField("name", v)} placeholder="Subtain Ul Hassan" />
              <Input label="Phone" value={data.phone} onChange={(v) => setField("phone", v)} placeholder="+92 348 8885446" />
              <Input label="Email" value={data.email} onChange={(v) => setField("email", v)} placeholder="you@email.com" />
              <Input label="LinkedIn" value={data.linkedin} onChange={(v) => setField("linkedin", v)} placeholder="linkedin.com/in/yourprofile" />
              <Input label="GitHub" value={data.github} onChange={(v) => setField("github", v)} placeholder="github.com/yourusername" />
            </>
          )}

          {tab === "education" && (
            <>
              {data.education.map((e, i) => (
                <SectionCard key={e.id} title={`Education ${i + 1}`} onRemove={data.education.length > 1 ? () => removeItem("education", e.id) : null}>
                  <Input label="Institution" value={e.institution} onChange={(v) => updateArr("education", e.id, "institution", v)} placeholder="University of Management Sciences..." />
                  <Input label="Degree" value={e.degree} onChange={(v) => updateArr("education", e.id, "degree", v)} placeholder="Bachelor of Science in AI" />
                  <Input label="Location" value={e.location} onChange={(v) => updateArr("education", e.id, "location", v)} placeholder="Kotli, Azad Kashmir" />
                  <div style={{ display: "flex", gap: 8 }}>
                    <Input label="From" value={e.from} onChange={(v) => updateArr("education", e.id, "from", v)} placeholder="Dec. 2020" half />
                    <Input label="To" value={e.to} onChange={(v) => updateArr("education", e.id, "to", v)} placeholder="Dec 2024" half />
                  </div>
                </SectionCard>
              ))}
              <AddMoreBtn onClick={() => addItem("education", { institution: "", degree: "", location: "", from: "", to: "" })} label="Add Education" />
            </>
          )}

          {tab === "experience" && (
            <>
              {data.experience.map((e, i) => (
                <SectionCard key={e.id} title={`Experience ${i + 1}`} onRemove={data.experience.length > 1 ? () => removeItem("experience", e.id) : null}>
                  <Input label="Job Title" value={e.title} onChange={(v) => updateArr("experience", e.id, "title", v)} placeholder="AI Intern" />
                  <Input label="Company" value={e.company} onChange={(v) => updateArr("experience", e.id, "company", v)} placeholder="XactMind" />
                  <Input label="Location" value={e.location} onChange={(v) => updateArr("experience", e.id, "location", v)} placeholder="Kotli, Azad Kashmir" />
                  <div style={{ display: "flex", gap: 8 }}>
                    <Input label="From" value={e.from} onChange={(v) => updateArr("experience", e.id, "from", v)} placeholder="June 2024" half />
                    <Input label="To" value={e.to} onChange={(v) => updateArr("experience", e.id, "to", v)} placeholder="Sep 2024" half />
                  </div>
                  <BulletEditor
                    bullets={e.bullets}
                    onChange={(idx, val) => updateBullet("experience", e.id, idx, val)}
                    onAdd={() => addBullet("experience", e.id)}
                    onRemove={(idx) => removeBullet("experience", e.id, idx)}
                  />
                </SectionCard>
              ))}
              <AddMoreBtn onClick={() => addItem("experience", { title: "", company: "", location: "", from: "", to: "", bullets: ["", ""] })} label="Add Experience" />
            </>
          )}

          {tab === "projects" && (
            <>
              {data.projects.map((p, i) => (
                <SectionCard key={p.id} title={`Project ${i + 1}`} onRemove={data.projects.length > 1 ? () => removeItem("projects", p.id) : null}>
                  <Input label="Project Name" value={p.name} onChange={(v) => updateArr("projects", p.id, "name", v)} placeholder="Dry AMD Prediction Using MONAI Transforms" />
                  <Input label="Technologies" value={p.tech} onChange={(v) => updateArr("projects", p.id, "tech", v)} placeholder="PyTorch, MONAI, ResNet50, VGG16" />
                  <div style={{ display: "flex", gap: 8 }}>
                    <Input label="From" value={p.from} onChange={(v) => updateArr("projects", p.id, "from", v)} placeholder="June 2021" half />
                    <Input label="To" value={p.to} onChange={(v) => updateArr("projects", p.id, "to", v)} placeholder="July 2021" half />
                  </div>
                  <BulletEditor
                    bullets={p.bullets}
                    onChange={(idx, val) => updateBullet("projects", p.id, idx, val)}
                    onAdd={() => addBullet("projects", p.id)}
                    onRemove={(idx) => removeBullet("projects", p.id, idx)}
                  />
                </SectionCard>
              ))}
              <AddMoreBtn onClick={() => addItem("projects", { name: "", tech: "", from: "", to: "", bullets: ["", ""] })} label="Add Project" />
            </>
          )}

          {tab === "skills" && (
            <>
              <TextArea label="Languages" value={data.skills.languages} onChange={(v) => setField("skills.languages", v)} placeholder="Python, C++, HTML, CSS, JavaScript, SQL" />
              <TextArea label="Frameworks" value={data.skills.frameworks} onChange={(v) => setField("skills.frameworks", v)} placeholder="PyTorch, TensorFlow, Django, Flutter, MONAI" />
              <TextArea label="Developer Tools" value={data.skills.tools} onChange={(v) => setField("skills.tools", v)} placeholder="GitHub, Visual Studio Code, Jupyter Notebook, PyCharm" />
            </>
          )}
        </div>

        {/* Download */}
        <div style={{ padding: "12px 16px", borderTop: "1px solid #eee" }}>
          <button onClick={handleDownload} style={{
            width: "100%", padding: "10px", borderRadius: 8, border: "none",
            background: "#111", color: "#fff", fontSize: 13.5, fontWeight: 600,
            cursor: "pointer",
          }}>
            ↓ Download / Print PDF
          </button>
        </div>
      </div>

      {/* ── RIGHT: PREVIEW ── */}
      <div style={{ flex: 1, overflowY: "auto", padding: "32px 24px", background: "#e8e8e8" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ background: "#fff", boxShadow: "0 2px 20px rgba(0,0,0,0.12)", borderRadius: 3 }}>
            <div ref={previewRef}>
              <CVPreview data={data} />
            </div>
          </div>
          <p style={{ textAlign: "center", fontSize: 11.5, color: "#888", marginTop: 12 }}>
            In the print dialog → select "Save as PDF" → set margins to Minimum
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Build Print HTML ─────────────────────────────────────────────────────────
function buildPrintHTML(data) {
  const SH = (label) => `<div class="cv-section-label">${label}</div><hr class="cv-hr" />`;
  let html = "";

  if (data.education.some((e) => e.institution)) {
    html += SH("Education");
    data.education.forEach((e) => {
      if (!e.institution) return;
      html += `<div class="cv-edu-block">
        <div class="cv-row"><span class="cv-bold">${e.institution}</span><span class="cv-right">${e.location || ""}</span></div>
        <div class="cv-row"><span class="cv-italic">${e.degree || ""}</span><span class="cv-right-italic">${e.from || ""}${e.to ? " – " + e.to : ""}</span></div>
      </div>`;
    });
  }

  if (data.experience.some((e) => e.title || e.company)) {
    html += SH("Experience");
    data.experience.forEach((e) => {
      if (!e.title && !e.company) return;
      const bullets = e.bullets.filter(Boolean).map((b) => `<li class="cv-bullet">${b}</li>`).join("");
      html += `<div class="cv-exp-block">
        <div class="cv-row"><span class="cv-bold">${e.title || ""}</span><span class="cv-right">${e.from || ""}${e.to ? " – " + e.to : ""}</span></div>
        <div class="cv-row"><span class="cv-italic">${e.company || ""}</span><span class="cv-right-italic">${e.location || ""}</span></div>
        <ul class="cv-bullets">${bullets}</ul>
      </div>`;
    });
  }

  if (data.projects.some((p) => p.name)) {
    html += SH("Projects");
    data.projects.forEach((p) => {
      if (!p.name) return;
      const bullets = p.bullets.filter(Boolean).map((b) => `<li class="cv-bullet">${b}</li>`).join("");
      html += `<div class="cv-proj-block">
        <div><span class="cv-bold">${p.name}</span>${p.tech ? `<span class="cv-italic"> / ${p.tech}</span>` : ""}</div>
        ${(p.from || p.to) ? `<div class="cv-date">${p.from || ""}${p.to ? " – " + p.to : ""}</div>` : ""}
        <ul class="cv-bullets">${bullets}</ul>
      </div>`;
    });
  }

  if (data.skills.languages || data.skills.frameworks || data.skills.tools) {
    html += SH("Technical Skills");
    if (data.skills.languages) html += `<div class="cv-skill-row"><strong>Languages</strong>: ${data.skills.languages}</div>`;
    if (data.skills.frameworks) html += `<div class="cv-skill-row"><strong>Frameworks</strong>: ${data.skills.frameworks}</div>`;
    if (data.skills.tools) html += `<div class="cv-skill-row"><strong>Developer Tools</strong>: ${data.skills.tools}</div>`;
  }

  return html;
}