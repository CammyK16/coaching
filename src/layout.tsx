import { jsxRenderer, useRequestContext } from 'hono/jsx-renderer';
import Navbar from './views/components/Navbar';

export const RootHtml = jsxRenderer(async ({ children }) => {
  const c = useRequestContext();
  const url = new URL(c.req.url);


  return (
    <html lang="en" class="overscroll-y-none">
      <head>
        <meta name="description" content="EEFAN" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>UFO Visualiser</title>
        <script src='./static/js/htmx.2.0.1.js'></script>
        <script src="/static/js/manual.js"></script>
        <link rel="stylesheet" href="/static/tailwind.css" />
      </head>

      <body class="flex flex-col overscroll-y-none overflow-hidden w-full h-screen">

        <Navbar className="basis-auto" pathname={url.pathname} />
        <div
          class="relative basis-full overflow-x-hidden flex flex-col"
          hx-boost="true"
          onload="checkIfScrollbarIsNeeded(this)"
        >
          <div class="w-full h-full flex flex-col">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
});
