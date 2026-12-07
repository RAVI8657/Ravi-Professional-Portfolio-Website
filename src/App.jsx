import React from 'react';

const profile = {
  name: 'Ravi Sinha',
  role: 'MERN Stack Developer Trainee',
  location: 'Greater Noida, India',
  email: 'ravisinha12nd@gmail.com',
  phone: '+91 7644045497',
  github: 'https://github.com/RAVI8657',
  linkedin: 'https://www.linkedin.com/in/ravi-sinha-178084256',
};

const skills = [
  { title: 'Frontend', items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'React Hooks', 'Context API', 'Redux'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'] },
  { title: 'Programming', items: ['Java — Core & Advanced'] },
  { title: 'Tools & Practices', items: ['Git', 'GitHub', 'VS Code', 'Agile Methodologies', 'Testing', 'Deployment', 'Generative AI Tools'] },
];

const projects = [
  {
    name: 'CoDe-HuB — Online Learning Platform',
    stack: 'React.js · Tailwind CSS · Framer Motion',
    description: 'Designed the frontend for a learning platform supporting student–instructor interaction and secure user accounts. Built the UI with React Hooks and Tailwind CSS, with layouts designed to work across device sizes.',
    tags: ['Learning platform', 'Responsive UI', 'React Hooks'],
    url: 'https://code-hub-online.netlify.app',
  },
  {
    name: 'DUCAT India Website Clone',
    stack: 'React.js · JavaScript (ES6+) · Bootstrap',
    description: 'A frontend recreation of the DUCAT India website, with pages for training programs, institute information, contact and login experiences.',
    tags: ['Website clone', 'Bootstrap', 'Multi-page UI'],
    url: 'https://ducatwebsite.netlify.app/',
  },
];

const experience = [
  {
    role: 'MERN Stack Developer with AI — Trainee',
    company: 'DUCAT — AI Training Institute',
    place: 'Noida Extension, India',
    date: 'Feb 2026 – Present',
    points: [
      'Build interactive frontend modules using HTML, CSS, vanilla JavaScript (ES6+) and React.js.',
      'Develop responsive interfaces and work with the MERN stack: MongoDB, Express.js, React.js and Node.js.',
    ],
  },
  {
    role: 'Summer Research and Innovation Intern',
    company: 'Asian Institute of Technology (AIT)',
    place: 'Bangkok, Thailand',
    date: 'Sep 2024 – Oct 2024',
    points: [
      'Contributed to interdisciplinary research spanning GIS remote sensing, UAV data collection and Brain–Computer Interfaces.',
      'Placed 1st among project teams for a Smart Cities interface prototype and presented the UI/UX concept to a review panel.',
      'Placed 3rd in an Exploratory Data Analysis hackathon, using Python to analyze and visualize large datasets.',
    ],
  },
  {
    role: 'Frontend Developer Trainee',
    company: 'NetCoreInfo Business Group',
    place: 'Noida — Film City, India',
    date: 'Dec 2023 – Jun 2024',
    points: [
      'Built production UI components in React.js, consuming REST APIs to render dynamic, data-driven views.',
      'Worked in Agile sprints to translate design requirements into responsive, reusable frontend layouts.',
      'Improved component state management and modular structure to reduce re-renders and improve cross-browser consistency.',
    ],
  },
];

const education = [
  { course: 'B.Tech. in Computer Science Engineering', institute: 'United College of Engineering and Research', date: '2021 – 2025', detail: 'CGPA: 7.15' },
  { course: 'Higher & Secondary Education', institute: 'S.R. Public School', date: '2017 – 2020', detail: 'Patna, Bihar' },
];

const certifications = [
  'NPTEL Java Programming Certification — Elite (National Programme)',
  'International Research Certification — Asian Institute of Technology (AIT), Thailand',
  'Web Development Certification — Octanet Services',
  'Certificate of Appreciation — Oasis Infobyte (Web Development)',
];

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mb-5">
      <p className="text-primary fw-bold text-uppercase small mb-2">{eyebrow}</p>
      <h2 className="display-6 fw-bold">{title}</h2>
      {text && <p className="text-secondary mb-0">{text}</p>}
    </div>
  );
}

function Navbar() {
  const links = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
      <div className="container py-2">
        <a className="navbar-brand fw-bold fs-4" href="#home">R<span className="text-primary">.</span>S</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#portfolioNav" aria-controls="portfolioNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="portfolioNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            {links.map(link => <li className="nav-item" key={link}><a className="nav-link fw-semibold" href={`#${link.toLowerCase()}`}>{link}</a></li>)}
            <li className="nav-item"><a className="btn btn-primary rounded-pill px-4" href={`mailto:${profile.email}`}>Let's talk</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header id="home" className="bg-light">
      <div className="container py-5">
        <div className="row align-items-center min-vh-75 py-5 g-5">
          <div className="col-lg-8">
            <span className="badge rounded-pill text-bg-primary px-3 py-2 mb-4">Available for developer opportunities</span>
            <p className="text-primary fw-bold text-uppercase mb-2">Hello, I'm</p>
            <h1 className="display-2 fw-bolder mb-3">{profile.name}<span className="text-primary">.</span></h1>
            <h2 className="h3 fw-semibold text-secondary mb-4">Frontend Developer <span className="text-primary">|</span> MERN Stack Developer</h2>
            <p className="lead text-secondary mb-4">
              I build responsive, component-driven web experiences with React.js and JavaScript.
              I enjoy turning ideas into clean interfaces and connecting them with reliable APIs.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <a className="btn btn-primary btn-lg rounded-pill px-4" href="#projects">Explore my work</a>
              <a className="btn btn-outline-dark btn-lg rounded-pill px-4" href={`mailto:${profile.email}`}>Contact me</a>
            </div>
            <div className="d-flex flex-wrap gap-4 mt-5 text-secondary small">
              <span>⌖ {profile.location}</span>
              <a className="link-secondary text-decoration-none" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="link-secondary text-decoration-none" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="bg-white border rounded-4 shadow-sm p-4 p-md-5 text-center">
              <div className="rounded-circle text-white d-flex align-items-center justify-content-center mx-auto mb-4 fw-bold display-1">
                <img style={{width:'100%', height:'100%' }} className='rounded-circle d-flex align-items-center justify-content-center' src='Ravi.img.jpeg'></img>
              </div>
              <h3 className="h4 fw-bold mb-1">Ravi Sinha</h3>
              <p className="text-secondary mb-4">Developer • Problem Solver • Learner</p>
              <div className="row g-2 text-center">
                <div className="col-6"><div className="bg-light rounded-3 p-3"><div className="fw-bold fs-4">3+</div><small className="text-secondary">Years timeline*</small></div></div>
                <div className="col-6"><div className="bg-light rounded-3 p-3"><div className="fw-bold fs-4">MERN</div><small className="text-secondary">Stack focus</small></div></div>
              </div>
              <small className="text-secondary d-block mt-3">*Based on the experience dates listed in my resume.</small>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="container py-5">
      <div className="row g-5 align-items-start">
        <div className="col-lg-4"><SectionTitle eyebrow="A little about me" title="Building for the web, one component at a time." /></div>
        <div className="col-lg-8">
          <p className="fs-5 text-secondary">I am a Web Developer with hands-on experience building responsive, component-driven interfaces using React.js and JavaScript (ES6+). My primary focus is frontend architecture, state management and cross-browser performance, while I am also comfortable working with Node.js, Express.js and REST APIs.</p>
          <p className="text-secondary">With a Computer Science Engineering background and applied research experience at the Asian Institute of Technology, I bring curiosity, structured problem-solving and a collaborative approach to development.</p>
          <div className="row g-3 mt-3">
            <div className="col-sm-6"><div className="border rounded-3 p-3 h-100"><span className="text-primary fw-bold">01</span><h3 className="h6 fw-bold mt-2">Frontend development</h3><p className="small text-secondary mb-0">Reusable components, responsive layouts and intuitive user experiences.</p></div></div>
            <div className="col-sm-6"><div className="border rounded-3 p-3 h-100"><span className="text-primary fw-bold">02</span><h3 className="h6 fw-bold mt-2">Full-stack foundations</h3><p className="small text-secondary mb-0">API integration and practical experience with the MERN stack.</p></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="bg-light py-5">
      <div className="container py-3">
        <SectionTitle eyebrow="What I work with" title="Technical skills" text="Tools and technologies from my development toolkit." />
        <div className="row g-4">
          {skills.map(group => (
            <div className="col-md-6 col-lg-3" key={group.title}>
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4">
                  <h3 className="h5 fw-bold mb-3">{group.title}</h3>
                  <div className="d-flex flex-wrap gap-2">{group.items.map(item => <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-2" key={item}>{item}</span>)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="container py-5">
      <SectionTitle eyebrow="Where I've worked" title="Professional experience" />
      <div className="row">
        <div className="col-lg-10">
          {experience.map((job, index) => (
            <div className="row g-3 pb-4 mb-4 border-bottom" key={job.company}>
              <div className="col-md-4">
                <span className="badge text-bg-primary rounded-pill mb-2">{job.date}</span>
                <h3 className="h5 fw-bold mb-1">{job.company}</h3>
                <p className="small text-secondary mb-0">{job.place}</p>
              </div>
              <div className="col-md-8">
                <h4 className="h5 fw-semibold">{job.role}</h4>
                <ul className="text-secondary mb-0">{job.points.map(point => <li className="mb-2" key={point}>{point}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-light py-5">
      <div className="container py-3">
        <SectionTitle eyebrow="Selected work" title="Projects" text="A couple of projects highlighted in my resume." />
        <div className="row g-4">
          {projects.map((project, i) => (
            <div className="col-lg-6" key={project.name}>
              <article className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
                <div className="bg-primary text-white p-4 p-lg-5">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="badge bg-white text-primary">PROJECT 0{i + 1}</span>
                    <span className="fs-2"><a style={{color : "white", textDecoration: "none"}} href={project.url}>↗</a></span>
                  </div>
                  <div className="display-5 fw-bold mt-4">{i === 0 ? 'Learn.' : 'Build.'}</div>
                  <p className="mb-0 opacity-75">{project.stack}</p>
                </div>
                <div className="card-body p-4">
                  <h3 className="h4 fw-bold">{project.name}</h3>
                  <p className="text-secondary">{project.description}</p>
                  <div className="d-flex flex-wrap gap-2">{project.tags.map(tag => <span className="badge bg-light text-dark border" key={tag}>{tag}</span>)}</div>
                  <p className="small text-secondary mt-3 mb-0">Source/demo link was not included in the resume.</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="container py-5">
      <div className="row g-5">
        <div className="col-lg-6">
          <SectionTitle eyebrow="Academic background" title="Education" />
          {education.map(item => (
            <div className="border-start border-3 border-primary ps-3 mb-4" key={item.course}>
              <span className="small text-primary fw-bold">{item.date}</span>
              <h3 className="h5 fw-bold mt-1 mb-1">{item.course}</h3>
              <p className="text-secondary mb-1">{item.institute}</p>
              <small className="text-secondary">{item.detail}</small>
            </div>
          ))}
        </div>
        <div className="col-lg-6">
          <SectionTitle eyebrow="Learning & recognition" title="Certifications" />
          <div className="list-group list-group-flush">
            {certifications.map((cert, i) => <div className="list-group-item px-0 py-3 d-flex gap-3" key={cert}><span className="text-primary fw-bold">0{i + 1}</span><span>{cert}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-dark text-white py-5">
      <div className="container py-4">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <p className="text-info fw-bold text-uppercase small">Have a project or opportunity?</p>
            <h2 className="display-5 fw-bold">Let's build something meaningful.</h2>
            <p className="text-white-50 mb-0">I'm open to connecting about frontend and MERN stack developer opportunities.</p>
          </div>
          <div className="col-lg-5">
            <div className="bg-white bg-opacity-10 rounded-4 p-4">
              <p className="mb-2"><span className="text-info">Email</span><br /><a className="text-white text-decoration-none" href={`mailto:${profile.email}`}>{profile.email}</a></p>
              <p className="mb-2"><span className="text-info">Phone</span><br /><a className="text-white text-decoration-none" href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a></p>
              <p className="mb-0"><span className="text-info">Location</span><br />{profile.location}</p>
              <a className="btn btn-info fw-semibold rounded-pill mt-4 px-4" href={`mailto:${profile.email}`}>Send an email ↗</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="bg-black text-white-50 py-3"><div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2"><small>© {new Date().getFullYear()} Ravi Sinha. Built with React & Bootstrap.</small><div className="d-flex gap-3"><a className="link-light" href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a className="link-light" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></div></footer>;
}

export default function App() {
  return <><Navbar /><Hero /><About /><Skills /><Experience /><Projects /><Education /><Contact /><Footer /></>;
}
