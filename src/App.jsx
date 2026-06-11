import { resume } from "./content";

function App() {
  return (
    <main className="resume-page">
      <article className="resume-sheet">
        <header className="resume-header">
          <div className="resume-identity">
            <h1>{resume.name}</h1>
            <p className="resume-title">{resume.title}</p>
          </div>

          <div className="resume-photo" aria-label="Espaco para foto">
            <div className="resume-photo-circle">
              {resume.photoUrl ? (
                <img
                  className="resume-photo-image"
                  src={resume.photoUrl}
                  alt={`Foto de ${resume.name}`}
                />
              ) : (
                resume.photoLabel
              )}
            </div>
          </div>
        </header>

        <section className="resume-contact">
          {resume.contact.map((item) => (
            <p key={item}>
              {item.startsWith("http") ? (
                <a href={item} target="_blank" rel="noreferrer">
                  {item}
                </a>
              ) : (
                item
              )}
            </p>
          ))}
        </section>

        <section className="resume-section">
          <h2>OBJETIVOS PROFISSIONAIS</h2>
          <p>{resume.objective}</p>
        </section>

        <section className="resume-section">
          <h2>FORMACAO</h2>
          {resume.education.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </section>

        <section className="resume-section">
          <h2>QUALIFICACOES</h2>
          <ul>
            {resume.qualifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="resume-columns">
          <section className="resume-section">
            <h2>IDIOMAS</h2>
            <ul>
              {resume.languages.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="resume-section">
            <h2>CURSOS</h2>
            <ul>
              {resume.courses.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </section>
      </article>
    </main>
  );
}

export default App;
