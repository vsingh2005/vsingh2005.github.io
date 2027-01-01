import React from "react";

const GROUPS = [
  { title: "Cloud", skills: ["Terraform", "AWS (EC2, S3, IAM, VPC)", "Docker", "Linux", "CI/CD", "AWS Braket"] },
  { title: "Embedded and hardware", skills: ["C and C++", "STM32 and ESP32", "LTSpice", "SystemVerilog", "UART, I2C, SPI", "PCB design and soldering"] },
  { title: "Data and machine learning", skills: ["Python", "SQL", "PyTorch", "PennyLane", "NumPy and pandas", "Computer vision on edge devices"] },
  { title: "Tools", skills: ["Git", "Bash", "TypeScript and Next.js", "FastAPI", "Wireshark"] },
];

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-16 py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="section-title">What I work with</h2>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <h3 className="text-lg font-bold text-brand-navy dark:text-white">{g.title}</h3>
              <ul className="mt-3 space-y-1.5 text-base text-brand-slate dark:text-gray-300">
                {g.skills.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
