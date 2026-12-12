const highlights = [
  { value: "34 Years", label: "Academic & professional experience" },
  { value: "19", label: "Ph.D. scholars guided" },
  { value: "2015", label: "Best Principal Award" },
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home">NC<span>.</span></a>
        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#highlights">Highlights</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="heroContent">
          <p className="eyebrow">ACADEMIC LEADERSHIP · STUDENT DEVELOPMENT</p>
          <h1>Nitin <span>Choudhari</span></h1>
          <p className="designation">Dean – Students Welfare</p>
          <p className="intro">
            Dedicated to academic excellence, student development, research,
            and institution building through 34 years of experience in
            engineering education.
          </p>
          <div className="heroActions">
            <a className="button primary" href="mailto:nitin.choudhari@ghrua.edu.in">Get in touch</a>
            <a className="button secondary" href="#about">View profile</a>
          </div>
        </div>
        <div className="monogram" aria-label="Nitin Choudhari initials">
          <div className="monogramCircle">NC</div>
          <p>ACADEMIA · RESEARCH · LEADERSHIP</p>
        </div>
      </section>

      <section className="stats" id="highlights" aria-label="Professional highlights">
        {highlights.map((item) => (
          <article className="stat" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </section>

      <section className="about section" id="about">
        <div className="sectionLabel">01 / ABOUT</div>
        <div className="aboutText">
          <h2>Experience that supports <em>people and progress.</em></h2>
          <p>
            I am Nitin Choudhari, serving as Dean – Students Welfare. With
            34 years of experience, my professional journey has been shaped
            by a commitment to education, academic leadership, research
            guidance, and the overall development of students.
          </p>
          <p>
            I value collaboration with colleagues and faculty members to
            create meaningful learning experiences, encourage research, and
            support students in realizing their potential.
          </p>
        </div>
      </section>

      <section className="recognition section">
        <div className="sectionLabel">02 / RECOGNITION</div>
        <div className="award">
          <div className="awardIcon" aria-hidden="true">✦</div>
          <div>
            <p className="awardKicker">AWARD & RECOGNITION</p>
            <h2>Best Principal Award</h2>
            <p>Recognized by Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU), 2015.</p>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="sectionLabel">03 / CONNECT</div>
        <div className="contactContent">
          <h2>Let’s connect and <em>collaborate.</em></h2>
          <p>For academic interaction, professional collaboration, or communication, please feel free to write to me.</p>
          <a className="emailLink" href="mailto:nitin.choudhari@ghrua.edu.in">
            nitin.choudhari@ghrua.edu.in <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Nitin Choudhari</span>
        <span>Personal academic portfolio</span>
      </footer>
    </main>
  );
}