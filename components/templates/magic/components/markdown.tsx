import ReactMarkdown from "react-markdown";

/**
 * Renders user-supplied markdown. react-markdown does not render raw HTML by default,
 * so user content can't inject scripts — keep it that way (don't add rehype-raw).
 */
export function Markdown({
  children,
  className,
  linkClassName,
}: {
  children: string;
  className?: string;
  linkClassName?: string;
}) {
  return (
    <div className={className}>
      <ReactMarkdown
        components={{
          a: ({ href, children }) => {
            const external = !!href && /^https?:\/\//.test(href);
            return (
              <a
                href={href}
                className={linkClassName}
                {...(external ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
