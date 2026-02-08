import "./Message.css";

function Message() {
  return (
    <section className="section-spacer message-section">
      <div className="container">
        <div
          className="text-reveal"
          style={{ maxWidth: "700px", margin: "0 auto" }}
        >
          <p
            style={{
              fontSize: "2rem",
              fontFamily: "var(--font-serif)",
              marginBottom: "30px",
            }}
          >
            "
          </p>
          <p
            style={{
              fontSize: "1.4rem",
              fontStyle: "italic",
              lineHeight: "1.6",
            }}
          >
            Seeing you two together makes me believe in true love. You balance
            each other perfectly. I'm always in your corner cheering you on.
          </p>
          <br />
          <p style={{ letterSpacing: "2px", fontSize: "0.9rem" }}>
            — WITH LOVE, YOUR BROTHER
          </p>
        </div>
      </div>
    </section>
  );
}

export default Message;
