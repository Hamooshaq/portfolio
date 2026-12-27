type DeploymentTarget = "local" | "preview" | "production";

/** Production is opt-in outside Vercel; hosted previews always win over a conflicting flag. */
export function deploymentTarget(env: Record<string, string | undefined> = process.env): DeploymentTarget {
  if (env.NODE_ENV !== "production" && env.PORTFOLIO_LOCAL_TEST === "1")
    return "local";
  if (
    env.VERCEL_ENV === "preview" ||
    (env.CONTEXT && env.CONTEXT !== "production") ||
    env.PORTFOLIO_DEPLOYMENT_TARGET === "preview"
  ) return "preview";
  if (
    env.VERCEL_ENV === "production" ||
    env.PORTFOLIO_DEPLOYMENT_TARGET === "production"
  ) return "production";
  // A Netlify production context is not enough to select the production database.
  if (env.CONTEXT === "production") return "preview";
  return "local";
}

export function isPreviewDeployment() {
  return deploymentTarget() === "preview";
}
