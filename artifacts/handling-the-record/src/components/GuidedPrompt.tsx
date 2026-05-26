interface Props {
  title: string;
  body?: string;
  question?: string;
  link?: { label: string; href: string };
  label?: string;
  variant?: "inset" | "invitation";
}

export default function GuidedPrompt({
  title,
  body,
  question,
  link,
  label = "Reader Prompt",
  variant = "inset",
}: Props) {
  const isInvitation = variant === "invitation";

  return (
    <section
      style={{
        background: "hsl(40 30% 94%)",
        padding: isInvitation
          ? "clamp(5rem, 14svh, 9rem) 0"
          : "clamp(2.5rem, 6svh, 4rem) 0",
        borderTop: isInvitation ? "1px solid hsl(30 10% 82%)" : "none",
        borderBottom: isInvitation ? "1px solid hsl(30 10% 82%)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: isInvitation ? "720px" : "600px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 3rem)",
        }}
      >
        <div
          style={{
            borderLeft: isInvitation ? "none" : "1px solid hsl(30 10% 75%)",
            paddingLeft: isInvitation ? 0 : "1.6rem",
          }}
        >
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: isInvitation ? "0.65rem" : "0.58rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "hsl(0 55% 42%)",
              marginBottom: isInvitation ? "1.4rem" : "0.9rem",
            }}
          >
            {label}
          </p>
          <h3
            style={{
              fontFamily:
                "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
              fontSize: isInvitation
                ? "clamp(2rem, 4.5vw, 3rem)"
                : "clamp(1.35rem, 2.6vw, 1.85rem)",
              fontWeight: isInvitation ? 400 : 500,
              lineHeight: 1.14,
              letterSpacing: "-0.015em",
              color: "hsl(30 10% 12%)",
              margin: isInvitation ? "0 0 1.6rem" : "0 0 1.1rem",
            }}
          >
            {title}
          </h3>
          {body && (
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: isInvitation
                  ? "clamp(1.05rem, 1.6vw, 1.2rem)"
                  : "clamp(0.95rem, 1.4vw, 1.05rem)",
                lineHeight: 1.78,
                color: "hsl(30 10% 22%)",
                margin: 0,
              }}
            >
              {body}
            </p>
          )}
          {question && (
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontSize: isInvitation
                  ? "clamp(1.1rem, 1.8vw, 1.3rem)"
                  : "clamp(1rem, 1.5vw, 1.15rem)",
                lineHeight: 1.55,
                color: "hsl(30 10% 18%)",
                margin: body ? "1.4rem 0 0" : 0,
              }}
            >
              {question}
            </p>
          )}
          {link && (
            <p style={{ marginTop: isInvitation ? "2.2rem" : "1.4rem" }}>
              <a
                href={link.href}
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: isInvitation ? "0.72rem" : "0.65rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "hsl(0 55% 42%)",
                  textDecoration: "none",
                  borderBottom: "1px solid hsl(0 55% 42%)",
                  paddingBottom: "0.2rem",
                }}
              >
                {link.label} →
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
