import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const defaultDescription =
  "A probabilistic mapping tool for thoughts, visions, relationships, family directions, careers, and institutional futures.";

const routeMetadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "The Downstream of Thought | Probabilistic Mapping",
    description: defaultDescription,
  },
  "/essay": {
    title: "The Essay | The Downstream of Thought",
    description: "The opening argument on how ideas acquire consequence through language, institutions, and civilization.",
  },
  "/model": {
    title: "The Mapping Method | The Downstream of Thought",
    description: "A structured method for tracing conditions, possible futures, execution gaps, and probability changers.",
  },
  "/crossing": {
    title: "The Crossing | The Downstream of Thought",
    description: "An inquiry into how ideas are translated, distorted, administered, and made consequential.",
  },
  "/watershed": {
    title: "The Watershed | The Downstream of Thought",
    description: "How institutions manufacture the assumptions and common sense of future thinkers.",
  },
  "/upstream-chamber": {
    title: "The Upstream Chamber | The Downstream of Thought",
    description: "A working room where raw reflection becomes language, frameworks, and possible institutions.",
  },
  "/chamber": {
    title: "The Upstream Chamber | The Downstream of Thought",
    description: "A working room where raw reflection becomes language, frameworks, and possible institutions.",
  },
};

export function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = routeMetadata[pathname] ?? {
      title: "Not Found | The Downstream of Thought",
      description: defaultDescription,
    };

    document.title = metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", metadata.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", metadata.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", metadata.description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", window.location.href);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", metadata.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", metadata.description);
  }, [pathname]);

  return null;
}
