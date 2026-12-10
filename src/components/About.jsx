import React from 'react';
import Decoration from './Decoration';

export default function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="portrait">
        <Decoration name="green-peach-wash.png" className="portrait-wash" />
        <Decoration name="orange-stroke.png" className="portrait-stroke" />
        <img
          className="portrait-photo"
          src={import.meta.env.BASE_URL + 'images/portrait-original.png'}
          alt=""
          loading="lazy"
        />
      </div>

      <Decoration name="fern.jpg" className="about-fern" />
      <Decoration name="orange-stroke.png" className="about-stroke" />

      <div className="about-content">
        <p className="eyebrow">About me</p>
        <h2 id="about-title">
          Creative <em>Developer</em>
        </h2>
        <p>I am Lindy, I am 23 years young, and I am a front-end developer interested in UI and UX design. My goal is to create things that make a difference in someone’s everyday life.</p>

        <div className="about-notes">
          <article>
            <h3>
              What <em>inspires</em> me
            </h3>
            <p>I have always liked helping people. I want to be someone other can count on and feel comfortable talking to. In my free time, I like going for walks, play games, cooking, and spend time with friends and family.</p>
          </article>
          <article>
            <h3>
              My plan to <em>action</em>
            </h3>
            <p>I start my project with talking to users and background research, then turn these findings into designs, and develop them into working products.</p>
          </article>
        </div>

        <div className="skills">
          { [
            {
              title: 'User Research',
              info: 'Find out what people need and where they get stuck.',
              color: '#e67b73',
            },
            {
              title: 'UX/UI Design',
              info: 'Turn ideas into real interactive prototypes and designs.',
              color: '#edbb51',
            },
            {
              title: 'Usability Testing',
              info: 'Understanding user needs through interviews and usability testing.',
              color: '#b5ab66',
            },
            {
              title: 'Front-end Development',
              info: 'Build websites with HTML, CSS, JavaScript, and React.',
              color: '#72bdd0',
            },
          ].map((skill, i) => (
            <article
              key={skill.title}
              style={{ '--accent': skill.color, '--card-index': i }}
              tabIndex="0"
              aria-label={`${skill.title}: ${skill.info}`}
            >
              <h3>{skill.title}</h3>
              <p>{skill.info}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
