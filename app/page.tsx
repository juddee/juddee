import Animations from '@/components/Animations';
import Gradient from '@/components/Gradient';
import { about, education, experience, posts, project, site, skills, socials } from '@/lib/data';

const nav = ['about', 'work', 'cv', 'blog'];
const ext = { target: '_blank', rel: 'noopener noreferrer' };

const Heading = ({ children }: { children: string }) => (<h2><span>{children}</span></h2>);

export default function Home() {
  return (
    <Animations>
      <Gradient />
      <div className="progress" aria-hidden />
      <header className="nav">
        <div className="wrap">
          <a href="#top" className="logo" aria-label="Back to top">JE</a>
          <nav aria-label="Main">
            {nav.map((id) => (<a key={id} href={`#${id}`} data-nav={id}>{id === 'cv' ? 'CV' : id}</a>))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <h1 aria-label={site.name}>
              {site.name.split(' ').map((w) => (
                <span className="word" key={w} aria-hidden>
                  {[...w].map((c, i) => (
                    <span className="letter" key={i}><span className="clip"><span className="char">{c}</span></span></span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="role intro">{site.role}</p>
            <ul className="buttons intro">
              <li><a className="button solid magnetic" href={site.cv} download>Download CV</a></li>
              {socials.map((s) => (<li key={s.label}><a className="button magnetic" href={s.href} {...ext}>{s.label}</a></li>))}
            </ul>
            <p className="intro"><a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <div className="portrait-wrap">
            <div className="portrait">
              {site.photo ? <img src={site.photo} alt={site.name} width={360} height={460} /> : <span aria-hidden>JE</span>}
            </div>
          </div>
        </section>

        <section id="about" className="wrap">
          <Heading>About</Heading>
          <div className="fill">
            {about.map((p) => (
              <p key={p}>{p.split(' ').map((w, i) => (<span key={i}><span className="w">{w}</span>{' '}</span>))}</p>
            ))}
          </div>
        </section>

        <div className="marquee" role="group" aria-label="Skills">
          <ul className="track">{skills.map((s) => (<li key={s}>{s}</li>))}</ul>
          <ul className="track" aria-hidden>{skills.map((s) => (<li key={s}>{s}</li>))}</ul>
        </div>

        <section id="work" className="wrap">
          <Heading>Selected work</Heading>
          <div className="panel-wrap">
            <article className="panel feature">
              <div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <div className="magnet"><a className="button light magnetic" href={project.href} {...ext}>Visit {project.name} ↗</a></div>
              </div>
              <ul className="features stagger">{project.features.map((f) => (<li key={f}>{f}</li>))}</ul>
            </article>
          </div>
        </section>

        <section id="cv" className="wrap">
          <Heading>Experience</Heading>
          <div className="timeline">
            <span className="line" aria-hidden />
            {experience.map((j) => (
              <article className="job reveal" key={j.org}>
                <p className="date">{j.date}</p>
                <div>
                  <h3>{j.role}</h3>
                  <p className="org">{j.org}</p>
                  <ul>{j.points.map((p) => (<li key={p}>{p}</li>))}</ul>
                </div>
              </article>
            ))}
          </div>
          <Heading>Education</Heading>
          <div className="education stagger">
            {education.map((e) => (<article key={e.title}><h3>{e.title}</h3><p>{e.org}</p></article>))}
          </div>
        </section>

        <section id="blog" className="wrap">
          <Heading>Blog</Heading>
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

        <section id="contact" className="wrap">
          <div className="panel-wrap">
            <div className="panel contact">
              <Heading>Open to talking about software roles.</Heading>
              <div className="magnet"><a className="button light magnetic" href={`mailto:${site.email}`}>Get in touch</a></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">© {new Date().getFullYear()} {site.name}</footer>
    </Animations>
  );
}
