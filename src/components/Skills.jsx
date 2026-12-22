import portfolioData from "../data/portfolioData";

function SkillGroup({ number, title, description, skills }) {
  return (
    <div className="skill-card">
      <div className="skill-card-header">
        <span className="skill-index">{number}</span>
        <h3>{title}</h3>
      </div>

      <p>{description}</p>

      <div className="skill-tags">
        {skills.map((skill) => (
          <span className="skill-tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  const { skills } = portfolioData;

  const skillGroups = [
    {
      number: "01",
      title: "Programming Languages",
      description: "Programming and web markup languages listed in my resume.",
      skills: skills.languages,
    },
    {
      number: "02",
      title: "Libraries & Databases",
      description: "Libraries and database technologies used in my projects.",
      skills: skills.librariesAndDatabases,
    },
    {
      number: "03",
      title: "Tools",
      description: "Development and productivity tools listed in my resume.",
      skills: skills.tools,
    },
    {
      number: "04",
      title: "Concepts",
      description: "Responsive web design and software development fundamentals.",
      skills: skills.concepts,
    },
    {
      number: "05",
      title: "Spoken Languages",
      description: "Languages I speak.",
      skills: skills.spokenLanguages,
    },
  ];

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-label">TECHNICAL SKILLS</div>

        <h2 className="section-title">
          Technologies I <span>work with.</span>
        </h2>

        <p className="section-description">
          Programming languages, frameworks, databases and development tools that I
          use while building responsive and practical applications.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <SkillGroup
              key={group.title}
              number={group.number}
              title={group.title}
              description={group.description}
              skills={group.skills}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;