import Animations from '@/components/Animations';
import { about, education, experience, posts, project, site, skills, socials } from '@/lib/data';

const nav = ['about', 'work', 'cv', 'blog'];
const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function Home() {
  return (
    <Animations>
      <div className="progress" aria-hidden />
      <div className="blob one" aria-hidden />
      <div className="blob two" aria-hidden />
      <header className="nav">
        <a href="#top" className="logo">JE</a>
        <nav aria-label="Main">
          {nav.map((id) => (<a key={id} href={`#${id}`} data-nav={id}>{id === 'cv' ? 'CV' : id}</a>))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div>
            <h1 aria-label={site.name}>
              {site.name.split(' ').map((w) => (
                <span className="word" key={w} aria-hidden>
                  {[...w].map((c, i) => (<span className="char" key={i}>{c}</span>))}
                </span>
              ))}
            </h1>
            <p className="role intro">{site.role}</p>
            <p className="intro"><a href={`mailto:${site.email}`}>{site.email}</a></p>
            <ul className="pills intro">
              {socials.map((s) => (<li key={s.label}><a className="pill" href={s.href} {...ext}>{s.label}</a></li>))}
              <li><a className="pill solid" href={site.cv} download>Download CV</a></li>
            </ul>
          </div>
          <div className="avatar">
            {site.photo ? <img src={site.photo} alt={site.name} width={220} height={220} /> : <span aria-hidden>JE</span>}
          </div>
        </section>

        <section id="about">
          <h2 className="reveal">About</h2>
          {about.map((p) => (<p className="reveal" key={p}>{p}</p>))}
          <p className="reveal"><strong>Open to talking about software roles. <a href={`mailto:${site.email}`}>Get in touch</a>.</strong></p>
        </section>

        <div className="marquee" aria-label="Skills">
          <ul className="track">{skills.map((s) => (<li key={s}>{s}</li>))}</ul>
          <ul className="track" aria-hidden>{skills.map((s) => (<li key={s}>{s}</li>))}</ul>
        </div>

        <section id="work">
          <h2 className="reveal">Selected work</h2>
          <article className="card feature reveal">
            <h3><a href={project.href} {...ext}>{project.name} ↗</a></h3>
            <p>{project.summary}</p>
            <ul className="pills stagger">{project.features.map((f) => (<li className="pill" key={f}>{f}</li>))}</ul>
          </article>
        </section>

        <section id="cv">
          <h2 className="reveal">Experience</h2>
          <div className="timeline">
            <span className="line" aria-hidden />
            {experience.map((j) => (
              <article className="job reveal" key={j.org}>
                <p className="date">{j.date}</p>
                <h3>{j.role}, {j.org}</h3>
                <ul>{j.points.map((p) => (<li key={p}>{p}</li>))}</ul>
              </article>
            ))}
          </div>
          <h2 className="reveal">Education</h2>
          <div className="grid stagger">
            {education.map((e) => (<article className="card" key={e.title}><h3>{e.title}</h3><p>{e.org}</p></article>))}
          </div>
        </section>

        <section id="blog">
          <h2 className="reveal">Blog</h2>
          <ul className="posts stagger">
            {posts.map((p) => (
              <li key={p.slug}>
                <a href={p.href} {...ext}>
                  <span className="date">{p.date} · {p.tag}</span>
                  <span className="title">{p.title}</span>
                  <span className="arrow" aria-hidden>→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} {site.name}</footer>
    </Animations>
  );
}
