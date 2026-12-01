'use client';

import { memo } from "react";
import { Code2, Brain, Globe, Wrench, Cpu, Eye, Zap, Server } from "lucide-react";
import { skillCategories } from "@/data/skills";
import * as TechIcons from "@/components/TechIcons";

const getSkillIcon = (skillName: string, categoryIconName?: string) => {
  const name = skillName.toLowerCase().replace(/[\s./-]/g, '');

  switch (name) {
    case 'python': return <TechIcons.PythonIcon size="1.375rem" />;
    case 'javascript': return <TechIcons.JSIcon size="1.375rem" />;
    case 'typescript': return <TechIcons.TSIcon size="1.375rem" />;
    case 'react': return <TechIcons.ReactIcon size="1.375rem" />;
    case 'nextjs': return <TechIcons.NextIcon size="1.375rem" />;
    case 'tailwindcss': return <TechIcons.TailwindIcon size="1.375rem" />;
    case 'tensorflow': return <TechIcons.TensorflowIcon size="1.375rem" />;
    case 'scikitlearn': return <TechIcons.SkLearnIcon size="1.375rem" />;
    case 'pandas': return <TechIcons.PandasIcon size="1.375rem" />;
    case 'numpy': return <TechIcons.NumPyIcon size="1.375rem" />;
    case 'gitgithub':
    case 'git': return <TechIcons.GitIcon size="1.375rem" />;
    case 'docker': return <TechIcons.DockerIcon size="1.375rem" />;
    case 'streamlit': return <TechIcons.StreamlitIcon size="1.375rem" />;
    case 'laravel': return <TechIcons.LaravelIcon size="1.375rem" />;
    case 'pytorch': return <Cpu size="1.25rem" className="text-[#EE4C2C]" aria-hidden="true" />;
    case 'yolov8':
    case 'opencv': return <Eye size="1.25rem" className="text-[#EA580C]" aria-hidden="true" />;
    case 'fastapi': return <Zap size="1.25rem" className="text-[#059669]" aria-hidden="true" />;
    case 'vercel': return <Server size="1.25rem" className="text-[#111111]" aria-hidden="true" />;
    default:
      switch (categoryIconName) {
        case 'Code2': return <Code2 size="1.25rem" className="text-gray-700" aria-hidden="true" />;
        case 'Brain': return <Brain size="1.25rem" className="text-[#EA580C]" aria-hidden="true" />;
        case 'Globe': return <Globe size="1.25rem" className="text-gray-700" aria-hidden="true" />;
        case 'Wrench': return <Wrench size="1.25rem" className="text-gray-700" aria-hidden="true" />;
        default: return <Code2 size="1.25rem" className="text-gray-700" aria-hidden="true" />;
      }
  }
};

const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Code2': return <Code2 size="1.25rem" aria-hidden="true" />;
    case 'Brain': return <Brain size="1.25rem" aria-hidden="true" />;
    case 'Wrench': return <Wrench size="1.25rem" aria-hidden="true" />;
    default: return <Globe size="1.25rem" aria-hidden="true" />;
  }
};

function Skills() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14 max-w-2xl">
          <h2 className="text-sm font-bold tracking-widest text-[#EA580C] uppercase mb-3">
            Capabilities
          </h2>
          <h3 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
            Technical Stack
          </h3>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed">
            Core languages, deep learning frameworks, and engineering tools used across my computer vision, data pipeline, and software projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-8 rounded-2xl bg-white border border-gray-200/80 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <div className="p-2.5 rounded-xl bg-orange-50 text-[#EA580C]">
                  {getCategoryIcon(category.icon)}
                </div>
                <h4 className="text-lg font-bold text-[#111111]">
                  {category.title}
                </h4>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" role="list">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    role="listitem"
                    className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/80 border border-gray-100 hover:border-orange-200 hover:bg-white transition-colors"
                  >
                    <div className="w-7 h-7 flex items-center justify-center shrink-0">
                      {getSkillIcon(skill.name, category.icon)}
                    </div>
                    <span className="text-sm font-semibold text-[#111111] truncate">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Skills);
