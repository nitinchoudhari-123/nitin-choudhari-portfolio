export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home">Nitin Choudhari</a>
        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <p className="eyebrow">Dean – Students Welfare</p>
        <h1>Academic leadership focused on people and progress.</h1>
        <p className="intro">
          34 years of experience in engineering education, student development,
          research guidance, and institution building.
        </p>
        <a className="emailLink" href="mailto:nitin.choudhari@ghrua.edu.in">
          Get in touch
        </a>
      </section>

      <section className="facts" aria-label="Professional highlights">
        <div><strong>34</strong><span>Years of experience</span></div>
        <div><strong>19</strong><span>Ph.D. scholars guided</span></div>
        <div><strong>2015</strong><span>Best Principal Award</span></div>
      </section>

      <section className="section" id="about">
        <p className="sectionLabel">About</p>
        <div>
          <h2>Committed to meaningful education.</h2>
          <p>
            My work centers on academic leadership, research guidance, and
            helping students realize their potential.
          </p>
          <p>
            I collaborate with faculty and colleagues to build thoughtful
            learning experiences and strengthen institutions.
          </p>
        </div>
      </section>

      <section className="section">
        <p className="sectionLabel">Recognition</p>
        <div>
          <h2>Best Principal Award</h2>
          <p>
            Recognized by Rashtrasant Tukadoji Maharaj Nagpur University in 2015.
          </p>
        </div>
      </section>

      <section className="section contact" id="contact">
        <p className="sectionLabel">Contact</p>
        <div>
          <h2>Let’s connect.</h2>
          <p>For academic or professional collaboration, write to me.</p>
          <a className="emailLink" href="mailto:nitin.choudhari@ghrua.edu.in">
            nitin.choudhari@ghrua.edu.in
          </a>
        </div>
      </section>

      <footer>
        <span>Nitin Choudhari</span>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}