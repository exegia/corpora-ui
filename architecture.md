# Architecture (/architecture)





<Mermaid
  chart="`flowchart LR
  subgraph Source[Source layers]
    Atoms[src/components/ui<br/>Atoms]
    Components[src/components/composed<br/>Components]
    Blocks[src/components/blocks<br/>Blocks]
    State[src/state<br/>Shared Jotai state]
  end

  Public[src/index.ts<br/>Public API]

  Atoms --> Public
  Components --> Public
  Blocks --> Public
  State --> Public

  subgraph Docs[Live documentation]
    Content[content/**/*.mdx<br/>Pages]
    Stories[src/components/stories<br/>Component previews]
    Demos[src/registry/demos<br/>Worked demos]
    Meta[meta.json<br/>Sidebar order]
    Fumapress[Fumapress]
  end

  Atoms -. documented by .-> Stories
  Components -. documented by .-> Stories
  Blocks -. documented by .-> Stories
  Stories --> Content
  Demos --> Content
  Content --> Fumapress
  Meta --> Fumapress
  Fumapress --> Site[Documentation site]`"
/>

## Source layers [#source-layers]

* `src/components/ui` — atoms.
* `src/components/composed` — components.
* `src/components/blocks` — blocks.
* `src/state` — the shared Jotai store and provider.

## State model [#state-model]

Stateful components never add a second provider. They use instance-keyed Jotai atom families and expose read/write hooks from the same module:

* `use<Feature>State(id)` reads the component state.
* `use<Feature>Actions(id)` writes without subscribing to unrelated changes.
* unnamed instances are dropped on unmount; explicit ids survive route changes.

## Documentation model [#documentation-model]

Fumapress renders `.md` and `.mdx` files in `content/` as pages. Frontmatter supplies titles and descriptions; `meta.json` controls sidebar ordering.

* `content/atoms`, `content/composed`, and `content/blocks` own component documentation, usage guidance, and prop notes.
* `src/components/stories/*.story.tsx` files define atom, composed-component, and block previews with TypeScript-derived prop controls.
* `src/registry/demos` supplies larger worked examples for composed components and blocks.
* `src/pages` is reserved for custom designs that need a React route.

To document a component, add its MDX page and a story, then list the page in the category's `meta.json`. No TypeScript documentation registry is needed.
