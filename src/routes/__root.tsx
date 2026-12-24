import inter from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import NavigationBar from "#/components/navigation-bar";
import { siteLinks, siteMeta } from "#/lib/seo";

import styles from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [{ charSet: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" }, ...siteMeta],
    links: [
      ...siteLinks,
      { rel: "preload", as: "font", type: "font/woff2", href: inter, crossOrigin: "anonymous" },
      { rel: "stylesheet", href: styles },
    ],
  }),
  shellComponent: ({ children }) => (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className={"d-flex flex-column min-vh-100"}>
          <NavigationBar />
          <div className="page container flex-grow-1 d-flex flex-column py-4 py-lg-5">{children}</div>
        </div>
        <Scripts />
      </body>
    </html>
  ),
});
