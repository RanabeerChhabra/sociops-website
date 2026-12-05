/**
 * Wraps every page and is re-created on each navigation, so each new page
 * fades in. Opacity only: a transform here would break the home intro's
 * fixed-position layers. Plain CSS, so the page shows even before
 * JavaScript loads.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
