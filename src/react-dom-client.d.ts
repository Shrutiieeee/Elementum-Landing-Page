// src/react-dom-client.d.ts
declare module "react-dom/client" {
  import * as React from "react";

  export interface Root {
    render(element: React.ReactElement): void;
    // optional methods you may need later
    // unmount(): void;
    // hydrate(element: React.ReactElement): void;
  }

  export function createRoot(container: Element | Document | DocumentFragment): Root;
}
