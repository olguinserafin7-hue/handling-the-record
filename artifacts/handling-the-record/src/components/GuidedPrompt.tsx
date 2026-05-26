interface Props {
  title: string;
  body?: string;
  question?: string;
  link?: { label: string; href: string };
}

export default function GuidedPrompt({ title, body, question, link }: Props) {
  return (
    <section
      style={{
        background: "hsl(40 30% 94%)",
        padding: "clamp(4rem, 10svh, 7rem) 0",
        borderTop: "1px solid hsl(30 10% 82%)",
        borderBottom: "1px solid hsl(30 10% 82%)",
      }}
    >
      <div
        style={{
          maxWidth: "680px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 3rem)",
        }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.6rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "hsl(0 55% 42%)",
            marginBottom: "1.2rem",
          }}
        >
          Reader Prompt
        </p>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(1.7rem, 3.6vw, 2.6rem)",
            fontWeight: 300,
            lineHeight: 1.12,
            letterSpacing: "-0.015em",
            color: "hsl(30 10% 12%)",
            margin: "0 0 1.4rem",
          }}
        >
          {title}
        </h3>
        {body && (
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(1rem, 1.5vw, 1.12rem)",
              lineHeight: 1.78,
              color: "hsl(30 10% 22%)",
              margin: 0,
            }}
          >
            {body}
          </p>
        )}
        {question && (
          <div
            style={{
              marginTop: body ? "1.8rem" : 0,
              paddingLeft: "1.2rem",
              borderLeft: "2px solid hsl(30 10% 70%)",
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(1.05rem, 1.7vw, 1.25rem)",
                lineHeight: 1.55,
                color: "hsl(30 10% 18%)",
                margin: 0,
              }}
            >
              {question}
            </p>
          </div>
        )}
        {link && (
          <p style={{ marginTop: "1.8rem" }}>
            <a
              href={link.href}
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.7rem",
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
    </section>
  );
}
