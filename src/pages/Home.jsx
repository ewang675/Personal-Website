import Government from './Government'
import CsProjects from './CsProjects'
import PolicyResearch from './PolicyResearch'
import Education from './Education'

function Home() {
  return (
    <>
      <div className="bio-section">
        <div className="bio-photo-wrap">
          <img src="/images/bio.png" alt="Emma Wang" className="bio-photo" />
        </div>
        <div className="bio-text">
          <h1>Emma Wang</h1>
          <svg
            className="bio-squiggle"
            viewBox="0 0 150 25"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 12c8-10 16-10 24 0s16 10 24 0 16-10 24 0 16 10 24 0 16-10 24 0 16 10 24 0"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <p>I love to read, write, and meet new people. 
            Thanks to my education, I tend to think very systematically and operationally, 
            but I have big ideas about how collective governance should work, 
            particularly at the intersection of democracy and technical expertise. 
            I hope to bridge the vision and the system. </p> 
            <p>.</p>
            <p> “An important new book, a new course of study, a new language, 
            seem things that I have torn from the long night of death.” 
            Wilhelm von Humboldt, The Limits of State Action (1852).</p>
        </div>
      </div>

      <div className="threads-grid">
        <Government />
        <CsProjects />
        <PolicyResearch />
        <Education />
      </div>
    </>
  )
}

export default Home
