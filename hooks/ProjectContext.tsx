"use client";

import { createContext, ReactNode } from "react";
import type { Project } from "@/types/ProjectType";
import { projects } from "@/data/projects";

const projectContext = createContext<Project[]>([]);
export default projectContext;

export function ProjectProvider({ children }: { children: ReactNode }) {
  return (
    <projectContext.Provider value={projects}>
      {children}
    </projectContext.Provider>
  );
}
