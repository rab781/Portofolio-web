import { memo } from "react";
import { skillCategories } from "@/data/skills";

// One colour per category row, in order, on the dark block
const accents = ["text-sun", "text-sky", "text-leaf", "text-lilac"];

function Skills() {
  return (
    <section className="section-inner">
      <h2 className="section-title">Tools I build with</h2>
      <p className="section-lead">
        Core languages, deep learning frameworks, and engineering tools used across my computer vision, data pipeline, and software projects.
      </p>

      <div className="mt-14">
        {skillCategories.map((category, index) => (
          <div
            key={category.title}
            className="reveal grid gap-5 border-t-2 border-paper/15 py-10 lg:grid-cols-12 lg:gap-8"
          >
            <h3 className={`text-2xl font-extrabold tracking-tight lg:col-span-4 ${accents[index % accents.length]}`}>
              {category.title}
            </h3>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 font-display text-2xl font-bold leading-tight sm:text-3xl lg:col-span-8">
              {category.skills.map((skill) => (
                <li key={skill.name}>{skill.name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default memo(Skills);
