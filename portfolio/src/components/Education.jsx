import Reveal from './Reveal.jsx'
import { profile } from '../data/profile.js'

export default function Education() {
  return (
    <section id="education" className="section container" aria-labelledby="edu-title">
      <Reveal><h2 id="edu-title" className="title">Education</h2></Reveal>
      <ol className="timeline">
        <Reveal as="li" className="tl">
          <span className="tl__node" aria-hidden="true" />
          <div className="glass tl__card">
            <h3>B.E. Artificial Intelligence and Machine Learning</h3>
            <p>Sri Eshwar College of Engineering</p>
            <ul className="tl__meta"><li>Second Year</li><li>CGPA: {profile.cgpa}</li></ul>
          </div>
        </Reveal>
      </ol>
    </section>
  )
}
