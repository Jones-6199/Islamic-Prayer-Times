
const Footer = () => {
  return (
    <footer style={footerStyle}>
      <p style={textStyle}>
        Crafted by{" "}
        <a
          href="https://github.com/Jones-6199"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}>
          Benziane Younes
        </a>
      </p>
      <p style={textStyle}>
        ☕ Made with <span style={codeStyle}>&lt;/&gt;</span> and lots of
      </p>
    </footer>
  );
};

// Styles
const footerStyle = {
  textAlign: "center",
  padding: "1.5rem",
  marginTop: "2rem",
  color: "#FFF",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const textStyle = {
  margin: "0.3rem 0",
  fontSize: "1rem",
  color: "#FFF",
};

const codeStyle = {
  color: "#00e676",
  fontWeight: "bold",
  fontFamily: "monospace",
};

const linkStyle = {
  textDecoration: "none",
  color: "#00e676",
  fontWeight: "bold",
  transition: "all 0.3s ease",
};

linkStyle[":hover"] = {
  color: "#005fa3",
  textDecoration: "underline",
};

export default Footer;
