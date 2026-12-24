import type { Localized } from '@/shared/types/content';
export interface Experience {
  id: string;
  slug: string;
  name: string;
  role: Localized;
  description: Localized;
}
// Tomado de la hoja de vida de Felipe (diciembre de 2026), que no da fechas.
export const experiences: readonly Experience[] = [
  {
    id: 'kodetto',
    slug: 'kodetto-ai',
    name: 'Kodetto.Ai',
    role: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' },
    description: {
      es: 'Plataforma empresarial que reúne CRM, proyectos, facturación, finanzas y educación digital. C#, .NET, React, TypeScript y PostgreSQL.',
      en: 'Business platform covering CRM, projects, invoicing, finance and online education. C#, .NET, React, TypeScript and PostgreSQL.',
    },
  },
  {
    id: 'nexus',
    slug: 'nexusodonto',
    name: 'NexusOdonto',
    role: {
      es: 'Líder de proyecto y desarrollador Full Stack',
      en: 'Project lead and Full Stack Developer',
    },
    description: {
      es: 'Sistema de gestión odontológica con web, backend y chatbot, hecho en equipo con Scrum.',
      en: 'Dental management system with a web app, backend and chatbot, built by a Scrum team.',
    },
  },
  {
    id: 'smart',
    slug: 'smartinventory',
    name: 'SmartInventory',
    role: {
      es: 'Desarrollador Full Stack e integración de IA',
      en: 'Full Stack Developer and AI integration',
    },
    description: {
      es: 'Inventario y venta de portátiles. Backend en C# y .NET, y un chatbot en Python con LangChain y LangGraph.',
      en: 'Laptop inventory and sales. C# and .NET backend, and a Python chatbot with LangChain and LangGraph.',
    },
  },
];
export { ExperienceList } from './ExperienceList';
