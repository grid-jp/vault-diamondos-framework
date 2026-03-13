/**
 * Diamond OS — Vault Protocol
 * PRISON REFORM GDP FRAMEWORK
 * South Africa Sovereign Operating System • Crime-to-Income Conversion Architecture
 *
 * Prison Reform converts crime-cost into GDP:
 *   Employment reintegrates • Housing stabilises • Psych Reform sustains
 */

import { GDPFramework } from "../types/framework";

export const PrisonReformGDP: GDPFramework = {
  id: "prison-reform-gdp",
  title: "Prison Reform GDP Framework",
  subtitle: "South Africa Sovereign Operating System",
  architecture: "Crime-to-Income Conversion Architecture",
  tagline:
    "Prison Reform converts crime-cost into GDP — Employment reintegrates, Housing stabilises, Psych Reform sustains",

  convergence: {
    id: "gdp-convergence",
    label: "GDP Convergence",
    description:
      "Central sovereign GDP node where rehabilitative pillars converge, converting systemic crime costs into productive national income.",
  },

  nodes: [
    {
      id: "prison-reform",
      label: "Prison Reform",
      description:
        "Peace Grid system that converts crime expenditure into sovereign income through structured rehabilitation, skills training, and reintegration pipelines.",
      tags: ["peace-grid", "crime-to-income", "rehabilitation"],
      color: "#8B0000",
    },
    {
      id: "employment",
      label: "Employment",
      description:
        "Robotics Workforce Transition programme that reintegrates formerly incarcerated citizens into productive employment via automation-adjacent vocational pathways.",
      tags: ["robotics-workforce-transition", "reintegration", "vocational"],
      color: "#00B4B4",
    },
    {
      id: "psych-reform",
      label: "Psych Reform",
      description:
        "Distributed Psych Commissioners network supporting community psychological stability, reducing recidivism and sustaining long-term GDP contributions from rehabilitated citizens.",
      tags: [
        "psych-commissioners",
        "community-stability",
        "recidivism-reduction",
      ],
      color: "#7B2FBE",
    },
    {
      id: "housing",
      label: "Housing",
      description:
        "Zero-down sovereign housing programme providing stable accommodation for reintegrating citizens, preventing re-offending and stabilising community GDP inputs.",
      tags: ["zero-down", "sovereign-housing", "community-stabilisation"],
      color: "#8B4513",
    },
  ],

  edges: [
    { from: "prison-reform", to: "gdp-convergence", label: "converts" },
    { from: "employment", to: "gdp-convergence", label: "reintegrates" },
    { from: "psych-reform", to: "gdp-convergence", label: "sustains" },
    { from: "housing", to: "gdp-convergence", label: "stabilises" },
    { from: "prison-reform", to: "psych-reform", label: "refers" },
    { from: "employment", to: "housing", label: "enables" },
    { from: "psych-reform", to: "gdp-convergence", label: "sustains" },
  ],
};

export default PrisonReformGDP;
