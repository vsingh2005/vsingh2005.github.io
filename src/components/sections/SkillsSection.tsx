import React from "react";
import { Shoulders } from "@/components/layout/Shoulders";

const Tool = ({ children }: { children: React.ReactNode }) => <strong className="font-bold text-brand-navy dark:text-white">{children}</strong>;

export function SkillsSection({ asPage = false }: { asPage?: boolean }) {
  const Title = asPage ? "h1" : "h2";
  return (
    <section id="skills" className="relative py-14 sm:py-20">
      <Shoulders kind="traces" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Title className="section-title">What I work with</Title>
        <div className="mt-7 max-w-4xl space-y-6 text-xl sm:text-2xl leading-relaxed text-brand-slate dark:text-gray-300">
          <p>
            For cloud work I write <Tool>Terraform</Tool> and <Tool>Bash</Tool>, run things in <Tool>Docker</Tool> on <Tool>Linux</Tool>,
            set up <Tool>CI/CD</Tool>, and use <Tool>AWS</Tool>: EC2, S3, IAM, VPC, and Braket.
          </p>
          <p>
            On the bench it&apos;s <Tool>C and C++</Tool> on <Tool>STM32</Tool> and <Tool>ESP32</Tool> boards, talking over UART, I2C, or SPI.
            I simulate circuits in <Tool>LTSpice</Tool>, write <Tool>SystemVerilog</Tool>, design PCBs, and solder them.
          </p>
          <p>
            For data and machine learning I use <Tool>Python</Tool>, <Tool>SQL</Tool>, <Tool>PyTorch</Tool>, PennyLane, NumPy, and pandas.
            This site runs on <Tool>TypeScript</Tool> and Next.js, and I&apos;ve also used FastAPI and Wireshark.
          </p>
        </div>
      </div>
    </section>
  );
}
