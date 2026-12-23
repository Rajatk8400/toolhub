"use client";

import { componentRegistry } from "./tools/registry";

// Resolve dynamic components inside the client boundary so Next can split
// the registry into per-tool chunks while retaining server-rendered controls.
export default function ToolInterface({ name }: { name: string }) {
  const Component = componentRegistry[name];
  return Component ? <Component /> : <p>This tool is temporarily unavailable.</p>;
}
