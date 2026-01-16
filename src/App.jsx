import { Container } from "@mui/material";
import MainContent from "./Components/MainContent";
import "./App.css";
import Footer from "./Components/Footer";

function App() {
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          width: "100vw",
        }}>
        <Container maxWidth="xl">
          <MainContent />
          <Footer />
        </Container>
      </div>
    </>
  );
}

export default App;
