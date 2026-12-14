import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./style.css";
import { Header } from "./client";
import { person as p } from "../data/portfolio";
const deploymentHost =
  process.env.VERCEL_ENV === "preview"
    ? process.env.VERCEL_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteOrigin = process.env.SITE_URL ||
  (deploymentHost ? "https://" + deploymentHost : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: p.name + " | " + p.role + " · " + p.specialty,
  description: p.intro,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" className="wrap">
          {children}
        </main>
      </body>
    </html>
  );
}
