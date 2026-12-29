import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness, Check, CheckCircle2,
  ChevronRight, Code2, Download, ExternalLink, Github, GraduationCap, LayoutDashboard,
  Linkedin, Mail, Menu, MessageSquare, MonitorSmartphone, Palette, Plus,
  Search, Send, Settings, Trash2, UserRound, X, Youtube
} from 'lucide-react';
import './style.css';

const defaultProjects = [
  { id: 1, title: 'AdFlow Pro', type: 'SaaS Web Application', desc: 'A full-stack advertisement workflow management platform with secure APIs, real-time React dashboards and efficient MongoDB data storage.', stack: 'React, Node.js, Express.js, MongoDB', status: 'Published', accent: 'purple' },
  { id: 2, title: 'Portfolio / Resume Platform', type: 'Full Stack', desc: 'A modern, responsive portfolio platform with reusable components, smooth navigation and optimized cross-device UI/UX.', stack: 'React, JavaScript, CSS', status: 'Published', accent: 'blue' },
  { id: 3, title: 'GitHub UI Clone', type: 'Frontend Engineering', desc: 'A pixel-perfect GitHub interface clone built with component-based architecture and responsive, maintainable frontend code.', stack: 'React, HTML, CSS, JavaScript', status: 'Published', accent: 'green' },
  { id: 4, title: 'Full-Stack Web Application', type: 'MERN Application', desc: 'A scalable MERN application featuring dynamic dashboards, RESTful APIs and structured database architecture.', stack: 'React, Node.js, Express.js, MongoDB', status: 'Published', accent: 'violet' }
];

const defaultSkills = [
  ['React','Frontend'], ['HTML & CSS','Frontend'], ['Tailwind CSS','Frontend'], ['JavaScript','Language'],
  ['Bootstrap 5','Frontend'], ['Node.js','Backend'], ['Express.js','Backend'], ['Python','Backend'],
  ['Django','Backend'], ['MongoDB','Database'], ['MySQL','Database'], ['PostgreSQL','Database'],
  ['Git & GitHub','Tools'], ['Vercel','Deployment'], ['REST APIs','Backend'], ['PHP Laravel','Backend']
];

const nav = ['Home','About','Projects','Skills','Journey','Services','Contact'];

const defaultProfile = {
  name: 'Muhammad Awais Ali',
  title: 'Software Engineer + Full Stack Developer',
  email: 'awaisalivhr93@gmail.com',
  phone: '+923054737765',
  location: 'Multan, Pakistan',
  summary: 'Results-driven MERN Stack developer building scalable web applications, RESTful APIs and production-ready software solutions.',
  profileImage: '/awais-profile-cutout.png',
  aboutImage: ''
};

function ReactIcon({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>;
}

function PythonIcon({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2c-5 0-5 2-5 4v2h6v1H5c-2 0-3 2-3 5 0 2 1 4 3 4h2v-3c0-2 2-4 5-4h5V5c0-2-2-3-5-3Z" fill="currentColor" opacity=".9"/><path d="M12 22c5 0 5-2 5-4v-2h-6v-1h8c2 0 3-2 3-5 0-2-1-4-3-4h-2v3c0 2-2 4-5 4H7v6c0 2 2 3 5 3Z" fill="currentColor" opacity=".55"/><circle cx="9" cy="5" r="1" fill="#09101f"/><circle cx="15" cy="19" r="1" fill="#09101f"/></svg>;
}

function NodeIcon({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" stroke="currentColor" strokeWidth="1.7"/><path d="M8 14.5V9l4 6v-6l4 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function AiIcon({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.5"/><path d="M9 9h6v6H9zM12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>;
}

function XIcon({ size = 16 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.2l7.2-8.2L2.8 2h6.4l4.4 5.8L18.9 2Zm-1.1 18h1.7L8.3 3.9H6.5L17.8 20Z"/></svg>;
}

function readImage(file, callback) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => callback(reader.result);
  reader.readAsDataURL(file);
}

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue];
}

function Header({ onAdmin }) {
  const [open,setOpen] = useState(false);
  const go = (id) => {
    setOpen(false);
    const target = document.getElementById(id.toLowerCase());
    target?.scrollIntoView({ behavior:'smooth' });
  };
  return (
    <header className="header">
      <a className="brand" href="#home" onClick={() => go('home')}>
        <span className="brand-mark">A</span>
        <span>Muhammad Awais Ali<small>SOFTWARE ENGINEER</small></span>
      </a>
      <button className="menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
        {open ? <X/> : <Menu/>}
      </button>
      <nav className={open ? 'nav show' : 'nav'}>
        {nav.map(n => <a key={n} href={'#'+n.toLowerCase()} onClick={() => go(n)}>{n}</a>)}
      </nav>
      <button className="btn btn-small cv" onClick={() => downloadCV()}>
        <Download size={15}/> Download CV
      </button>
      <button className="admin-shortcut" aria-label="Open admin panel" onClick={onAdmin} title="Admin panel">
        <Settings size={15}/>
      </button>
    </header>
  );
}

function downloadCV() {
  const link = document.createElement('a');
  link.href = '/Awais_Resume_Updated.pdf';
  link.download = 'Awais_Resume_Updated.pdf';
  link.click();
}

function PublicPortfolio({ onAdmin }) {
  const [projects] = useStoredState('awais_projects_v2', defaultProjects);
  const [skills] = useStoredState('awais_skills_v2', defaultSkills);
  const [profile] = useStoredState('awais_profile_v2', defaultProfile);
  const [sent,setSent] = useState(false);
  const [open,setOpen] = useState(false);
  const [messages,setMessages] = useStoredState('awais_messages', []);

  const submitMessage = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = {
      id: Date.now(),
      name: data.get('name'),
      email: data.get('email'),
      subject: data.get('subject'),
      message: data.get('message'),
      date: new Date().toISOString(),
      read: false
    };
    setMessages([message, ...messages]);
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <>
      <Header onAdmin={onAdmin}/>
      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="availability"><i/> Available for opportunities</div>
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Hi, I'm <span>{profile.name}</span></h1>
            <h2>{profile.title}</h2>
            <p className="lead">{profile.summary}</p>
            <div className="actions">
              <a className="btn" href="#contact">Let's Connect <Send size={16}/></a>
              <a className="btn btn-outline" href="#projects">View My Projects <ArrowRight size={16}/></a>
            </div>
            <div className="socials">
              <a href="https://github.com/awaisali022" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
              <a href="https://youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube/></a>
              <a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X"><XIcon/></a>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-glow"/>
            <div className="hero-orbit hero-orbit-one"/>
            <div className="hero-orbit hero-orbit-two"/>
            <div className="hero-dots"/>
            <div className="portrait">
              {profile.profileImage
                ? <img className="portrait-photo" src={profile.profileImage} alt={profile.name} loading="eager" fetchPriority="high"/>
                : <img className="portrait-photo" src="/awais-profile-cutout.png" alt={profile.name} loading="eager" fetchPriority="high"/>}
            </div>
            <div className="float-chip chip-react"><ReactIcon/> <span>React.js</span></div>
            <div className="float-chip chip-node"><NodeIcon/> <span>Node.js</span></div>
            <div className="float-chip chip-python"><PythonIcon/> <span>Python</span></div>
            <div className="float-chip chip-ai"><AiIcon/> <span>AI &amp; ML</span></div>
          </div>
          <div className="hero-stats" aria-label="Portfolio statistics">
            <div><strong>1+</strong><span>Years Experience</span></div>
            <div><strong>3+</strong><span>Projects Completed</span></div>
            <div><strong>BSCS</strong><span>COMSATS University</span></div>
            <div><strong>Vehari</strong><span>Pakistan</span></div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="about-grid">
            <div className="about-card about-photo">
              <div className="about-avatar">{profile.aboutImage ? <img src={profile.aboutImage} alt={profile.name}/> : <span>A</span>}</div>
              <div className="avatar-status"><span/><small>Available to work</small></div>
            </div>
            <div className="about-card about-main">
              <p className="eyebrow">ABOUT ME</p>
              <h2>Turning Ideas Into<br/><span>Innovative Solutions</span></h2>
              <p>I'm Muhammad Awais Ali, a results-driven Full Stack Web Developer. I specialize in dynamic user interfaces, RESTful APIs and efficient database architectures using the MERN stack.</p>
              <div className="facts">
                <span><GraduationCap/> BS Computer Science</span>
                <span><BriefcaseBusiness/> Open to opportunities</span>
              </div>
            </div>
            <div className="about-card skills-card">
              <p className="eyebrow">MY SKILLS</p>
              <h3>Technologies I Work With</h3>
              <div className="tech-grid">
                {skills.slice(0,8).map(([name]) => <span key={name}><b>{name.slice(0,1)}</b>{name}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading heading-row">
            <div><p className="eyebrow">MY PROJECTS</p><h2>Featured <span>Projects</span></h2></div>
            <a className="text-link" href="https://github.com/awaisali022" target="_blank" rel="noreferrer">View All Projects <ArrowRight size={15}/></a>
          </div>
          <div className="project-grid">
            {projects.filter(p => p.status !== 'Draft').map((p,i) => (
              <article className="project-card" key={p.id}>
                <div className={`project-visual accent-${p.accent || 'purple'}`}>
                  <span className="project-type">{p.type}</span>
                  {p.image
                    ? <img className="project-photo" src={p.image} alt={p.title}/>
                    : <div className="browser"><div className="browser-bar"><i/><i/><i/></div><div className="browser-body"><b/><div><i/><i/><i/></div></div></div>}
                  <span className="project-number">0{i+1}</span>
                </div>
                <div className="project-info">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="stack">{p.stack.split(',').map(s => <span key={s}>{s.trim()}</span>)}</div>
                  <div className="project-links"><a href="#contact">Live Demo <ArrowUpRight size={13}/></a><a href="https://github.com/awaisali022" target="_blank" rel="noreferrer">GitHub <Github size={13}/></a></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading"><p className="eyebrow">EXPERTISE</p><h2>Skills & <span>Technologies</span></h2></div>
          <div className="skill-grid">{skills.map(([name,type],i) => (
            <div className="skill" key={name}><div className="skill-icon">{['⚛','N','JS','H','T','⬡','◆','🐍','E','⌘','API','✦'][i] || '•'}</div><div><b>{name}</b><small>{type}</small></div><CheckCircle2 className="skill-check" size={15}/></div>
          ))}</div>
        </section>

        <section className="section journey" id="journey">
          <div className="section-heading"><p className="eyebrow">MY JOURNEY</p><h2>Experience & <span>Education</span></h2></div>
          <div className="timeline">
            <div className="timeline-item"><span className="time">2023 — Present</span><div><h3>Bachelors of Computer Science</h3><p>COMSATS University Islamabad, Pakistan</p></div><GraduationCap/></div>
            <div className="timeline-item"><span className="time">2021 — 2023</span><div><h3>Intermediate of Computer Science</h3><p>Post Graduate College, Pakistan</p></div><GraduationCap/></div>
            <div className="timeline-item"><span className="time">2023 — Present</span><div><h3>Full Stack Developer</h3><p>MERN applications, REST APIs, databases and production deployments</p></div><BriefcaseBusiness/></div>
            <div className="timeline-item"><span className="time">Jul 2026 — Aug 2026</span><div><h3>Software Engineering Intern · AuraTek AI</h3><p>Lahore, Pakistan · HTML, CSS, Tailwind CSS, JavaScript, Python and Django</p></div><BriefcaseBusiness/></div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-heading"><p className="eyebrow">SERVICES</p><h2>What I <span>Offer</span></h2></div>
          <div className="service-grid">
            <div className="service"><Code2/><h3>Web Development</h3><p>Modern, responsive websites built for speed and clarity.</p></div>
            <div className="service"><MonitorSmartphone/><h3>Full Stack Applications</h3><p>Complete applications with APIs, databases and dashboards.</p></div>
            <div className="service"><Palette/><h3>UI / UX Development</h3><p>Thoughtful interfaces that feel simple and intuitive.</p></div>
            <div className="service"><Search/><h3>AI Integration</h3><p>Useful AI features and API integrations for web products.</p></div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-panel">
            <div><p className="eyebrow">GET IN TOUCH</p><h2>Let's Work <span>Together</span></h2><p className="subtext">Have an opportunity or project idea? Send me a message.</p><div className="contact-details"><a href={`mailto:${profile.email}`}><Mail/> {profile.email}</a><a href={`tel:${profile.phone}`}><UserRound/> {profile.phone}</a><span><UserRound/> {profile.location}</span></div></div>
            <form className="contact-form" onSubmit={submitMessage}>
              <label>Your name<input name="name" required placeholder="Enter your name"/></label>
              <label>Email address<input type="email" name="email" required placeholder="you@example.com"/></label>
              <label>Subject<input name="subject" required placeholder="Project inquiry"/></label>
              <label>Message<textarea name="message" required rows="4" placeholder="Tell me about your project..."/></label>
              <button className="btn" type="submit">Send Message <Send size={16}/></button>
              {sent && <small className="form-note"><Check size={13}/> Message saved successfully.</small>}
            </form>
          </div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">A</span><span>Muhammad Awais Ali<small>BUILD · INNOVATE · GROW</small></span></a><p>© {new Date().getFullYear()} Muhammad Awais Ali. All rights reserved.</p><a className="back-top" href="#home">↑</a></footer>
    </>
  );
}

function Login({ onLogin, onBack }) {
  const [error,setError] = useState('');
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get('email') === 'admin@awais.dev' && data.get('password') === 'admin123') onLogin();
    else setError('Invalid credentials. Use the demo account shown below.');
  };
  return <div className="login-page"><button className="login-back" onClick={onBack}><ArrowRight/> Back to portfolio</button><form className="login-card" onSubmit={submit}><div className="login-logo">A</div><p className="eyebrow">ADMIN PORTAL</p><h2>Welcome back</h2><label>Email address<input name="email" type="email" required defaultValue="admin@awais.dev"/></label><label>Password<input name="password" type="password" required defaultValue="admin123"/></label>{error&&<small className="login-error">{error}</small>}<button className="btn" type="submit">Sign in <ArrowRight size={16}/></button><div className="demo-account">Demo: admin@awais.dev / admin123</div></form></div>;
}

function AdminPanel({ onLogout, onViewSite }) {
  const [projects,setProjects] = useStoredState('awais_projects_v2', defaultProjects);
  const [skills,setSkills] = useStoredState('awais_skills_v2', defaultSkills);
  const [messages,setMessages] = useStoredState('awais_messages', []);
  const [profile,setProfile] = useStoredState('awais_profile_v2', defaultProfile);
  const [tab,setTab] = useState('Overview');
  const [mobile,setMobile] = useState(false);
  const [editing,setEditing] = useState(null);
  const [query,setQuery] = useState('');
  const tabs = [
    ['Overview',LayoutDashboard], ['Projects',BriefcaseBusiness], ['Skills',Code2],
    ['Messages',MessageSquare], ['Settings',Settings]
  ];
  const saveProject = (event) => {
    event.preventDefault();
    const d = new FormData(event.currentTarget);
    const item = { id: editing?.id || Date.now(), title:d.get('title'), type:d.get('type'), desc:d.get('desc'), stack:d.get('stack'), status:d.get('status'), accent:d.get('accent'), image:editing?.image||'' };
    setProjects(editing ? projects.map(p => p.id === editing.id ? item : p) : [item, ...projects]);
    setEditing(null);
  };
  const filteredProjects = projects.filter(p => (p.title || '').toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="admin-shell">
      <aside className={mobile?'admin-sidebar open':'admin-sidebar'}>
        <button className="admin-mobile-close" onClick={() => setMobile(false)}><X/></button>
        <a className="brand admin-brand" onClick={onViewSite}><span className="brand-mark">A</span><span>Muhammad Awais Ali<small>ADMIN PANEL</small></span></a>
        <nav>{tabs.map(([name,Icon]) => <button key={name} className={tab===name?'active':''} onClick={() => {setTab(name);setMobile(false)}}><Icon size={17}/>{name}{name==='Messages'&&messages.filter(m=>!m.read).length>0&&<b>{messages.filter(m=>!m.read).length}</b>}</button>)}</nav>
        <button className="admin-profile" onClick={onLogout}><span>AA</span><div><b>Muhammad Awais Ali</b><small>Administrator</small></div><ChevronRight size={15}/></button>
      </aside>
      <main className="admin-main">
        <header className="admin-header"><button className="admin-menu" onClick={() => setMobile(true)}><Menu/></button><div className="admin-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects..."/></div><button className="icon-button" onClick={onViewSite} title="View website"><ExternalLink size={16}/></button><button className="admin-avatar" onClick={onLogout}>AA</button></header>
        {tab==='Overview'&&<section className="admin-content"><div className="admin-title"><div><p>COMMAND CENTER</p><h1>Dashboard Overview</h1></div><button className="btn" onClick={() => setTab('Projects')}><Plus size={16}/> New Project</button></div><div className="stat-grid"><div><span className="stat-icon purple"><BriefcaseBusiness/></span><p>Total Projects</p><h2>{projects.length}</h2><small>Portfolio workspace</small></div><div><span className="stat-icon blue"><Code2/></span><p>Skills</p><h2>{skills.length}</h2><small>Across 6 categories</small></div><div><span className="stat-icon green"><MessageSquare/></span><p>Messages</p><h2>{messages.length}</h2><small>{messages.filter(m=>!m.read).length} unread</small></div><div><span className="stat-icon amber"><BarChart3/></span><p>Published</p><h2>{projects.filter(p=>p.status==='Published').length}</h2><small>Live projects</small></div></div><div className="admin-panels"><div className="admin-panel"><div className="panel-title"><h3>Recent Projects</h3><button onClick={()=>setTab('Projects')}>View all</button></div>{projects.slice(0,4).map(p=><div className="project-row" key={p.id}><span className={`project-thumb ${p.accent||'purple'}`}><Code2/></span><div><b>{p.title}</b><small>{p.type}</small></div><span className={`status ${(p.status||'Draft').toLowerCase()}`}>{p.status}</span></div>)}</div><div className="admin-panel activity-panel"><div className="panel-title"><h3>Recent Activity</h3></div><div className="activity"><i/><div><b>Portfolio dashboard opened</b><small>Just now</small></div></div><div className="activity"><i/><div><b>{projects.length} projects in workspace</b><small>Updated locally</small></div></div><div className="activity"><i/><div><b>{messages.length} contact messages</b><small>Saved on this device</small></div></div></div></div></section>}
        {tab==='Projects'&&<section className="admin-content"><div className="admin-title"><div><p>PORTFOLIO CONTENT</p><h1>Projects</h1></div><button className="btn" onClick={()=>setEditing({})}><Plus size={16}/> Add Project</button></div><div className="table-card"><table><thead><tr><th>Project</th><th>Category</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filteredProjects.map(p=><tr key={p.id}><td><div className="table-project"><span className={`project-thumb ${p.accent||'purple'}`}><Code2/></span><div><b>{p.title}</b><small>{p.stack}</small></div></div></td><td>{p.type}</td><td><span className={`status ${(p.status||'Draft').toLowerCase()}`}>{p.status}</span></td><td><button className="table-action" onClick={()=>setEditing(p)}>Edit</button><button className="table-action danger" onClick={()=>setProjects(projects.filter(x=>x.id!==p.id))}><Trash2 size={14}/></button></td></tr>)}</tbody></table></div></section>}
        {tab==='Messages'&&<section className="admin-content"><div className="admin-title"><div><p>INBOX</p><h1>Messages</h1></div></div><div className="message-list">{messages.length ? messages.map(m=><article className={m.read?'message-row':'message-row unread'} key={m.id} onClick={()=>setMessages(messages.map(x=>x.id===m.id?{...x,read:true}:x))}><span className="message-avatar">{m.name.charAt(0).toUpperCase()}</span><div><b>{m.name}</b><small>{m.email}</small><p>{m.subject}</p></div><time>{new Date(m.date).toLocaleDateString()}</time></article>):<div className="empty-state"><MessageSquare/><h3>No messages yet</h3><p>Contact form submissions will appear here.</p></div>}</div></section>}
        {tab==='Skills'&&<section className="admin-content"><div className="admin-title"><div><p>TECHNOLOGY STACK</p><h1>Skills</h1></div><button className="btn" onClick={()=>{const name=prompt('Skill name');const type=prompt('Category','Frontend');if(name)setSkills([...skills,[name,type||'Other']]);}}><Plus size={16}/> Add Skill</button></div><div className="admin-skills">{skills.map(([name,type],i)=><div key={name}><span>{name.slice(0,1)}</span><div><b>{name}</b><small>{type}</small></div><button onClick={()=>setSkills(skills.filter((_,j)=>j!==i))}><Trash2 size={14}/></button></div>)}</div></section>}
        {tab==='Settings'&&<section className="admin-content"><div className="admin-title"><div><p>SYSTEM</p><h1>Settings</h1></div></div><div className="settings-grid"><form className="settings-card" onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);setProfile({name:d.get('name'),title:d.get('title'),email:d.get('email'),phone:d.get('phone'),location:d.get('location'),summary:d.get('summary'),profileImage:profile.profileImage,aboutImage:profile.aboutImage});alert('Profile updated successfully.');}}><h3>Portfolio Profile</h3><label>Display name<input name="name" defaultValue={profile.name}/></label><label>Professional title<input name="title" defaultValue={profile.title}/></label><label>Email<input name="email" type="email" defaultValue={profile.email}/></label><label>Phone<input name="phone" defaultValue={profile.phone}/></label><label>Location<input name="location" defaultValue={profile.location}/></label><label>Summary<textarea name="summary" rows="3" defaultValue={profile.summary}/></label><label>Profile photo<input type="file" accept="image/*" onChange={e=>readImage(e.target.files?.[0], image=>setProfile({...profile,profileImage:image}))}/></label><label>About photo<input type="file" accept="image/*" onChange={e=>readImage(e.target.files?.[0], image=>setProfile({...profile,aboutImage:image}))}/></label><button className="btn" type="submit">Save Changes</button></form><div className="settings-card"><h3>Admin Account</h3><p>Demo credentials</p><div className="credential-row"><span>Email</span><b>admin@awais.dev</b></div><div className="credential-row"><span>Password</span><b>admin123</b></div><button className="btn btn-outline" onClick={()=>{localStorage.removeItem('awais_projects_v2');localStorage.removeItem('awais_skills_v2');localStorage.removeItem('awais_profile_v2');localStorage.removeItem('awais_messages');window.location.reload();}}>Reset Demo Data</button></div></div></section>}
      </main>
      {editing&&<div className="modal-backdrop" onMouseDown={()=>setEditing(null)}><form className="project-modal" onSubmit={saveProject} onMouseDown={e=>e.stopPropagation()}><div className="modal-head"><h2>{editing.id?'Edit Project':'Add Project'}</h2><button type="button" onClick={()=>setEditing(null)}><X/></button></div><label>Project title<input name="title" required defaultValue={editing.title||''}/></label><label>Category<input name="type" required defaultValue={editing.type||'Web App'}/></label><label>Description<textarea name="desc" required rows="3" defaultValue={editing.desc||''}/></label><label>Technology stack<input name="stack" required defaultValue={editing.stack||'React, Node.js'}/></label><label>Project image<input type="file" accept="image/*" onChange={e=>readImage(e.target.files?.[0], image=>setEditing({...editing,image}))}/></label>{editing.image&&<img className="modal-image-preview" src={editing.image} alt="Project preview"/>}<div className="form-grid"><label>Status<select name="status" defaultValue={editing.status||'Published'}><option>Published</option><option>Draft</option></select></label><label>Accent<select name="accent" defaultValue={editing.accent||'purple'}><option value="purple">Purple</option><option value="blue">Blue</option><option value="green">Green</option><option value="violet">Violet</option></select></label></div><button className="btn" type="submit">Save Project <Check size={16}/></button></form></div>}
    </div>
  );
}

function App() {
  const [auth,setAuth] = useState(sessionStorage.getItem('awais_admin') === 'true');
  const [route,setRoute] = useState(location.hash === '#admin' ? (sessionStorage.getItem('awais_admin') === 'true' ? 'admin' : 'login') : 'site');
  useEffect(() => {
    const onHash = () => setRoute(location.hash === '#admin' ? (auth ? 'admin' : 'login') : 'site');
    window.addEventListener('hashchange',onHash);
    return () => window.removeEventListener('hashchange',onHash);
  }, [auth]);
  const openAdmin = () => { location.hash='admin'; setRoute(auth?'admin':'login'); };
  const login = () => { sessionStorage.setItem('awais_admin','true');setAuth(true);setRoute('admin'); };
  const logout = () => { sessionStorage.removeItem('awais_admin');setAuth(false);location.hash='';setRoute('site'); };
  const viewSite = () => { location.hash='';setRoute('site'); };
  if (route==='admin' && auth) return <AdminPanel onLogout={logout} onViewSite={viewSite}/>;
  if (route==='login') return <Login onLogin={login} onBack={viewSite}/>;
  return <PublicPortfolio onAdmin={openAdmin}/>;
}

createRoot(document.getElementById('root')).render(<App/>);
