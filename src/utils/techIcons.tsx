import {
  FaReact,
  FaJsSquare,
  FaCss3Alt,
  FaHtml5,
  FaNodeJs,
  FaDatabase,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiGooglemaps,
} from "react-icons/si";

import { MdApi, MdOutlineStorage } from "react-icons/md";
import type { JSX } from "react";

export const techIcons: Record<string, JSX.Element> = {
  // Core
  React: <FaReact className="text-sky-500" />,
  JavaScript: <FaJsSquare className="text-yellow-500" />,
  TypeScript: <SiTypescript className="text-blue-600" />,

  // Styling
  CSS: <FaCss3Alt className="text-blue-500" />,
  "CSS Grid": <FaCss3Alt className="text-blue-400" />,
  "Tailwind CSS": <SiTailwindcss className="text-cyan-500" />,

  // Backend / Data
  "API REST": <MdApi className="text-green-600" />,
  PokeAPI: <MdApi className="text-red-500" />,
  "Base de datos": <FaDatabase className="text-indigo-600" />,
  "Estado Global": <MdOutlineStorage className="text-purple-600" />,
  "Estado Local": <MdOutlineStorage className="text-purple-400" />,
  "Node.js": <FaNodeJs className="text-green-700" />,

  // Otros
  HTML: <FaHtml5 className="text-orange-600" />,
  Formularios: <MdApi className="text-slate-600" />,
  "Email.js": <MdApi className="text-emerald-600" />,
  "Google Maps API": <SiGooglemaps className="text-red-600" />,
};
