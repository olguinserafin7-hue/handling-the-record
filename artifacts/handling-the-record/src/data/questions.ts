export interface ResearchQuestion {
  id: string;
  question: string;
  context: string;
}

export const questions: ResearchQuestion[] = [
  {
    id: "q1",
    question: "Who planted the deodars?",
    context:
      "The laborers who put these trees in the ground in 1885 are described in one document as \"of Chinese and Spanish descent.\" We found traces of Chinese workers in nearby ranch journals. We found nothing at all about the Spanish workers. Perhaps you have heard stories — from family, from neighbors, from anyone who grew up near this street?",
  },
  {
    id: "q2",
    question: "What did Thomas Hoag know about the workers?",
    context:
      "Hoag was invited back every year to turn on the Christmas lights. We do not know what he knew or said about the people who planted the trees with him. Perhaps someone does.",
  },
  {
    id: "q3",
    question: "What did Altadena's Black community look like in daily life?",
    context:
      "We searched digital archives for photographs of the Black community that built west Altadena after 1968 and found almost nothing. The archives were not designed to document it. This needs to change, and documentation is still possible. If you have photographs, letters, or memories, they matter.",
  },
  {
    id: "q4",
    question: "Where exactly were the Tongva settlements in Altadena?",
    context:
      "The 1962 Johnston map is approximate and built on colonial records. We have not been able to transcribe the Harrington field notes, which may hold more specific information. If you know this landscape, or know someone who does, that knowledge is irreplaceable.",
  },
];

export interface ArchiveGuideResource {
  title: string;
  description: string;
  url?: string | null;
}

export const archiveGuide: ArchiveGuideResource[] = [
  {
    title: "The Society of American Archivists",
    description:
      "A clear, non-specialist introduction to what archives are and how to approach them.",
    url: null,
  },
  {
    title: "UCLA Library — Primary Resources and Archives",
    description:
      "Practical and approachable guide to using primary sources.",
    url: null,
  },
  {
    title: "Densho Digital Repository",
    description:
      "Built around Japanese American incarceration history, an excellent model of community-driven archival research — worth reading for how it was assembled and for its content.",
    url: null,
  },
  {
    title: "Michelle Caswell — Urgent Archives (2021)",
    description:
      "The clearest theoretical account of why certain communities are absent from official archives and what can be done about it. Directly relevant to Altadena.",
    url: null,
  },
  {
    title: "StoryCorps — Oral History Guide",
    description:
      "A straightforward guide to recording your own oral histories, including a specific initiative for fire-affected communities.",
    url: null,
  },
];
