import { findProject } from './legacy-projects.data';
import type { ExhibitionSlug } from '../types/exhibition.types';
export const selectedSlugs = [
  'kodetto-ai',
  'autotaller-manager',
  'nexusodonto',
  'smartinventory',
  'gestor-de-vuelos',
] as const satisfies readonly ExhibitionSlug[];
export function exhibitionProject(slug: ExhibitionSlug) {
  const project = findProject(slug);
  if (!project) throw new Error(`Missing exhibition project: ${slug}`);
  return project;
}
export const selectedProjects = selectedSlugs.map(exhibitionProject);
export const flightExcerpt = `public interface IFlightsOperationalService
{
    Task ConfirmCheckInAsync(int flightId,
        CancellationToken cancellationToken = default);

    Task<bool> IsStatusTransitionAllowedAsync(
        int currentStatusId, int newStatusId,
        CancellationToken cancellationToken = default);
}`;
export const graphExcerpt = `graph = StateGraph(ChatState)

graph.add_node("call_model", call_model)
graph.add_node("tools", ToolNode(TOOLS))
graph.add_node("mark_escalated", mark_escalated)

graph.set_entry_point("call_model")`;
