/**
 * Diamond OS — Vault Protocol
 * South Africa Sovereign Operating System
 *
 * GDP Framework Registry
 * Exports all sovereign economic convergence architectures defined within
 * the Vault DiamondOS framework.
 */

export * from "./types/framework";
export { RoadsToGDP } from "./frameworks/roads-to-gdp";
export { PrisonReformGDP } from "./frameworks/prison-reform-gdp";

import { GDPFramework } from "./types/framework";
import { RoadsToGDP } from "./frameworks/roads-to-gdp";
import { PrisonReformGDP } from "./frameworks/prison-reform-gdp";

/**
 * Central registry of all GDP Convergence Frameworks
 * defined under the South Africa Sovereign Operating System.
 */
export const FrameworkRegistry: Record<string, GDPFramework> = {
  [RoadsToGDP.id]: RoadsToGDP,
  [PrisonReformGDP.id]: PrisonReformGDP,
};

/**
 * Retrieve a framework by its ID.
 */
export function getFramework(id: string): GDPFramework | undefined {
  return FrameworkRegistry[id];
}

/**
 * List all registered framework IDs.
 */
export function listFrameworks(): string[] {
  return Object.keys(FrameworkRegistry);
}
