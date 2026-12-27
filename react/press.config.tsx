import { defineConfig } from "fumapress"
import { rssPlugin } from "fumapress/plugins/rss"
import { fumadocsMdx } from "fumapress/adapters/mdx"
import { metaSchema, pageSchema } from "fumapress/adapters/mdx/schema"
import { defineDocs } from "fumadocs-mdx/macro"
import { createDocsLayoutPage } from "fumapress/layouts/docs"
import { createHomeLayoutPage } from "fumapress/layouts/home"
import { createRootLayout } from "fumapress/layouts/root"
import { lucideIconsPlugin } from "fumadocs-core/source/plugins/lucide-icons"
import { Link } from "fumapress/client"
import { ExegiaProvider } from "./src/lib/state/exegia-provider"

import { SidebarProvider, SidebarTrigger, useSidebar } from "fumadocs-ui/layouts/docs/slots/sidebar"
import { DocsSidebar } from "./src/components/docs/sidebar"

const SITE_URL = process.env.SITE_URL ?? "http://192.168.0.225:4000"
const RootLayout = createRootLayout()

const DocsLayout = createDocsLayoutPage<typeof config.$context>({
  async render(page) {
    return {
      ...page,
      layoutProps: {
        containerProps: {
          className: "[--fd-layout-width:100%]",
        },
        tabMode: "top",
        slots: { sidebar: { root: DocsSidebar, provider: SidebarProvider, trigger: SidebarTrigger, useSidebar } },
      },
      pageProps: {
        className: "max-w-none",
        full: true,
        tableOfContent: {
          style: "clerk",
        },
      },
    }
  },
})

const HomeLayout = createHomeLayoutPage<typeof config.$context>({
  async render() {
    return {
      layoutProps: {
        nav: { transparentMode: "top" },
        links: [
          { text: "Atoms", url: "/atoms/button", active: "nested-url" },
          { text: "Composed", url: "/composed", active: "nested-url" },
          { text: "Blocks", url: "/blocks", active: "nested-url" },
          { text: "Getting started", url: "/getting-started" },
        ],
      },
    }
  },
})

const docs = defineDocs({
  dir: "content",
  docs: {
    files: ["**/*.md", "**/*.mdx"],
    async: true,
    schema: pageSchema,
    lastModified: true,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
})

const config = defineConfig({
  mode: "static",
  plugins: [
    {
      name: "pages-metadata",
      init() {
        // Fumapress resolves metadata URLs against the origin, including for project sites.
        const resolveUrl = this.absoluteUrl.bind(this)
        this.absoluteUrl = (pathname, ...options) =>
          resolveUrl(`${import.meta.env.BASE_URL}${pathname.replace(/^\//, "")}`, ...options)
      },
    },
  ],
  renderRoot: ({ children, ...props }) => (
    <RootLayout {...props}>
      <ExegiaProvider sound>{children}</ExegiaProvider>
    </RootLayout>
  ),
  content: docs.toFumadocsSource(),
  loaderOptions: {
    plugins: [lucideIconsPlugin()],
  },
  site: {
    name: "corpora/ui",
    baseUrl: SITE_URL,
    git: {
      user: "exegia",
      repo: "corpora-ui",
      branch: "dev",
    },
  },
  defaultLayoutProps: {
    nav: {
      title: (
        <span className="inline-flex items-center">
          <img src={`${import.meta.env.BASE_URL}logo-light.svg`} alt="Corpora docs" className="h-9 w-auto dark:hidden" />
          <img src={`${import.meta.env.BASE_URL}logo-dark.svg`} alt="Corpora docs" className="hidden h-9 w-auto dark:block" />
        </span>
      ),
    },
    githubUrl: "https://github.com/exegia/corpora-ui",
  },
  renderNotFound: () => (
    <main>
      <h1>Page not found</h1>
      <Link href="/">Back to home</Link>
    </main>
  ),
  renderPage: (props) =>
    props.page.url === "/" ? (
      <HomeLayout {...props} />
    ) : (
      <DocsLayout {...props} />
    ),
  meta: {
    root() {
      return (
        <>
          <link rel="icon" href={`${import.meta.env.BASE_URL}favicon.ico`} sizes="32x32" />
          <link rel="icon" href={`${import.meta.env.BASE_URL}favicon.svg`} type="image/svg+xml" />
          <link rel="alternate" type="application/rss+xml" href={`${import.meta.env.BASE_URL}rss.xml`} />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin=""
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Geist:ital,wght@0,100..900;1,100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap"
            rel="stylesheet"
          />
        </>
      )
    },
  },
}).adapters(fumadocsMdx())

export default config.plugins(rssPlugin<typeof config.$context>({ alternateLink: false }))
