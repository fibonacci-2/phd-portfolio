import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';

const Index = () => (
  <Main
    description={
      "Saad Mankarious's personal website. New York based Stanford ICME graduate, "
      + 'VP of Engineering at Smile Identity, co-founder of Arthena and Matroid, and YC Alumni.'
    }
  >
    <article className="post" id="index">
      <header>
        <div className="title">
          <h2>
            <Link to="/">About Saad</Link>
          </h2>
          <p>
            I am a PhD student at Geroge Washingto University, supervised by Professor{' '}
            <a href="https://www.linkedin.com/in/ayahzirikly/">Ayah Zirikly</a>. I am intrested in developing human-centered AI applications.
          </p>
        </div>
      </header>
      <p>
        {' '}
            I am currently conducting research on leveraging social media data to detect signs of
            mental illness using large language models (LLMs) and pretrained language models (PLMs).
            My work also focuses on improving the generalizability of these models across underrepresented demographic
            groups, particularly with respect to race, language, and gender, by addressing both dataset imbalances and inherent model biases.

        {/* I am also exploring Agentic AI and AI Safety {' '} */}
      </p>
      <p>
        Learn more {' '}
        <Link to="/about">about me</Link>, or you can check out my{' '}
        <Link to="/resume">resume</Link>, <Link to="/projects">projects</Link>,{' '}
        view <Link to="/stats">site statistics</Link>, or{' '}
        <Link to="/contact">contact</Link> me.
      </p>
      <p>
        {' '}
        Source available{' '}
        <a href="https://github.com/mldangelo/personal-site">here</a>.
      </p>
    </article>
  </Main>
);

export default Index;
