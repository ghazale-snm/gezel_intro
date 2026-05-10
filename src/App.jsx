import './App.css'

function App() {
  return (
    <main className="intro">
      <p className="intro__eyebrow">Introduction</p>
      <h1 className="intro__title">GEZEL</h1>
      <p className="intro__lead">
        This is a short welcome page for GEZEL — who she is, what she cares about,
        and what you might want to know first. The details below are placeholders
        until you add the real story.
      </p>
      <section className="intro__section" aria-labelledby="who-heading">
        <h2 id="who-heading">Who she is</h2>
        <p>
          GEZEL is introduced here as a person (or persona) you are presenting to
          your audience. Replace this paragraph with her background, role, and the
          tone you want visitors to feel when they land here.
        </p>
      </section>
      <section className="intro__section" aria-labelledby="more-heading">
        <h2 id="more-heading">More soon</h2>
        <p>
          You mentioned you will specify what to include next. This layout is
          ready for extra sections, links, images, or a timeline whenever you are.
        </p>
      </section>
    </main>
  )
}

export default App
