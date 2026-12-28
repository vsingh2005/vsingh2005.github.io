import React from "react";

const GROUPS = [
  { title: "Cloud", skills: ["Terraform", "AWS (EC2, S3, IAM, VPC)", "Docker", "Linux", "CI/CD", "AWS Braket"] },
  { title: "Embedded and hardware", skills: ["C and C++", "FreeRTOS", "STM32 and ESP32", "LTSpice", "SystemVerilog", "UART, I2C, SPI", "PCB design and soldering"] },
  { title: "Data and machine learning", skills: ["Python", "SQL", "PyTorch", "PennyLane", "NumPy and pandas", "Computer vision on edge devices"] },
  { title: "Tools", skills: ["Git", "Bash", "TypeScript and Next.js", "FastAPI", "CMake and Make", "Wireshark"] },
];

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-16 py-20 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="section-title">What I work with</h2>
        <dl className="mt-10 sm:mt-14">
          {GROUPS.map((g) => (
            <div key={g.title} className="grid lg:grid-cols-12 gap-x-8 gap-y-2 py-8 border-t border-surface-lightBorder dark:border-surface-darkBorder">
              <dt className="lg:col-span-4 text-lg font-bold text-brand-navy dark:text-white">{g.title}</dt>
              <dd className="lg:col-span-8 text-lg leading-relaxed text-brand-slate dark:text-gray-300">{g.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
