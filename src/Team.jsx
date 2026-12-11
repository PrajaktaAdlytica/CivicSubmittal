import React from "react";
import "./team.css";

const people = [
  {
    "name": "Tjaša Vidmar",
    "role": "Permitting Workflow Lead",
    "bio": "Maps how applicants and reviewers move between the initial submission, requested changes, and a revised packet.",
    "image": "/team-portraits/tjasa-vidmar.jpg"
  },
  {
    "name": "Žiga Jakovac",
    "role": "Document Systems Lead",
    "bio": "Defines how plan versions, comments, and missing materials stay visible as a packet changes.",
    "image": "/team-portraits/ziga-jakovac.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-civicsubmittal" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Ljubljana, Slovenia</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the CivicSubmittal team</Heading>
          <p>The perspectives behind CivicSubmittal’s work on permit packets, review, and revisions.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
