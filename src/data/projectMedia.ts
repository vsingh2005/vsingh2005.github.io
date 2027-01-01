export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

// Real renders and photos, by project slug. Projects without one stay text only.
export const PROJECT_IMAGES: Record<string, ProjectImage[]> = {
  "asme-mechatronics": [
    {
      src: "/images/projects/drone.webp?v=2",
      alt: "CAD render of a four-propeller drone with round blade guards",
      width: 2186,
      height: 1294,
      caption: "The 2025 drone. CAD by the UMass ASME IAM3D team.",
    },
    {
      src: "/images/projects/rover-assembled.webp?v=4",
      alt: "CAD render of a four-wheeled rover with a digging arm, a claw, and a collection bucket",
      width: 1633,
      height: 1409,
      caption: "The 2026 excavation rover. CAD by the UMass ASME IAM3D team.",
    },
  ],
  "doe-wind-turbine": [
    {
      src: "/images/projects/wind-turbine.webp",
      alt: "White three-blade model wind turbine standing on a workshop bench",
      width: 900,
      height: 1200,
      caption: "The UMass Collegiate Wind Competition team's turbine in the workshop.",
    },
  ],
};
