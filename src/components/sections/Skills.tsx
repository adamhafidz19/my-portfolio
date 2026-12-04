import { Code2, Container, Database, Layers, Wrench } from "lucide-react";
import type { Dictionary } from "@/dictionaries";
import { resumeData } from "@/data/resumeData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCard } from "@/components/ui/SkillCard";

const icons = [Code2, Layers, Database, Container, Wrench];

export function Skills({ dictionary }: { dictionary: Dictionary }) {
  return (
    <section
      id="skills"
      className="border-t border-black/10 bg-white/35 dark:border-white/10 dark:bg-black/10"
    >
      <div className="section-shell">
        <SectionHeading
          eyebrow="02 / Capabilities"
          title={dictionary.sections.skills}
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {resumeData.skillGroups.map(
            ({ group, description, items }, index) => {
              const Icon = icons[index];
              return (
                <SkillCard
                  key={group}
                  number={String(index + 1).padStart(2, "0")}
                  icon={<Icon size={14} aria-hidden="true" />}
                  title={group}
                  description={description}
                  skills={items}
                  className="lg:last:odd:col-span-2"
                />
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}
