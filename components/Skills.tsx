import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section className="band" id="skills">
      <div className="in">
        <h2>My skills</h2>
        <p style={{ marginTop: 14 }}>
          I write JavaScript and TypeScript on both sides, so one person can follow a bug
          from the screen to the server.
        </p>
        <div className="lay">
          {skillGroups.map((group) => (
            <div key={group.name}>
              <h3>{group.name}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <p>{group.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
