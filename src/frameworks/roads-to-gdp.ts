/**
 * Diamond OS — Vault Protocol
 * ROADS TO GDP
 * South Africa Sovereign Operating System • Economic Convergence Architecture
 *
 * All roads converge on sovereign GDP:
 *   Liquidity funds it • Robotics generates it • Housing secures it • IP compounds it
 */

import { GDPFramework } from "../types/framework";

export const RoadsToGDP: GDPFramework = {
  id: "roads-to-gdp",
  title: "Roads to GDP",
  subtitle: "South Africa Sovereign Operating System",
  architecture: "Economic Convergence Architecture",
  tagline:
    "All roads converge on sovereign GDP — Liquidity funds it • Robotics generates it • Housing secures it • IP compounds it",

  convergence: {
    id: "gdp-convergence",
    label: "GDP Convergence",
    description:
      "Central sovereign GDP node where all economic pillars converge to generate national wealth.",
  },

  nodes: [
    {
      id: "liquidity",
      label: "Liquidity",
      description:
        "Metal-backed sovereign currency system providing foundational economic liquidity through a 3-tier metal coin structure with a 5oz sovereign reserve.",
      tags: ["metal-backed", "3-tier-metal-coins", "5oz-sovereign-reserve"],
      color: "#C9A84C",
    },
    {
      id: "robotics",
      label: "Robotics",
      description:
        "SAROS OS-powered autonomous robotics platform enabling citizen PPU (Personal Production Unit) ownership to drive productivity and GDP generation.",
      tags: ["saros-os", "citizen-ppu-ownership", "automation"],
      color: "#00B4B4",
    },
    {
      id: "ip-youth",
      label: "IP + Youth",
      description:
        "Intellectual property dividend system channelled to youth-owned LLCs, paying a 7.5% IP dividend to compound sovereign GDP through the next generation.",
      tags: ["7.5%-ip-dividend", "youth-llcs", "intellectual-property"],
      color: "#2E8B57",
    },
    {
      id: "housing",
      label: "Housing",
      description:
        "Zero-down sovereign housing programme using 3-D printed foundations to provide affordable, scalable national housing stock that secures GDP.",
      tags: ["zero-down", "3d-foundations", "sovereign-housing"],
      color: "#8B4513",
    },
  ],

  edges: [
    { from: "liquidity", to: "gdp-convergence", label: "funds" },
    { from: "robotics", to: "gdp-convergence", label: "generates" },
    { from: "ip-youth", to: "gdp-convergence", label: "compounds" },
    { from: "housing", to: "gdp-convergence", label: "secures" },
    { from: "liquidity", to: "ip-youth", label: "capitalises" },
    { from: "robotics", to: "housing", label: "builds" },
  ],
};

export default RoadsToGDP;
