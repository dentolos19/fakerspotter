import ReactMarkdown from "react-markdown";

/** Renders the page copy in `public/assets/`. Its headings sit below the page's own `h1`. */
export default function PageText({ children }: { children: string }) {
  return (
    <ReactMarkdown
      components={{
        h2: ({ children }) => <h2 className={"h4 fw-bold mt-5 mb-3"}>{children}</h2>,
        li: ({ children }) => <li className={"py-1"}>{children}</li>,
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
