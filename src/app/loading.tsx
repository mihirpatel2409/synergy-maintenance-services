import { LoadingScreen } from "@/components/brand/loading-screen";

/**
 * Shown by Next.js while a route segment suspends / streams.
 * Full-viewport overlay so navigations get the same branded moment as the
 * first-visit intro splash.
 */
export default function Loading() {
  return <LoadingScreen variant="overlay" />;
}
