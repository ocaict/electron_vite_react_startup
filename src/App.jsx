import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link as RouterLink,
} from "react-router";
import {
  Box,
  Button,
  AppBar,
  Toolbar,
  Typography,
  Container,
  CssBaseline,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

// --- Page Components ---

// The Home page component
const HomePage = ({ count, setCount }) => (
  <Container maxWidth="md" sx={{ mt: 4 }}>
    <Typography variant="h3" gutterBottom>
      Welcome to the Home Page
    </Typography>
    <Typography variant="body1">
      This is the main page of our application. Use the navigation bar above to
      explore other pages.
    </Typography>

    <Button
      variant="contained"
      sx={{ mb: 2 }}
      onClick={() => setCount((pre) => pre + 1)}
    >
      Increment+
    </Button>
    <br />
    <Button variant="contained" onClick={() => setCount((pre) => pre - 1)}>
      Decrement-
    </Button>
    <Typography variant="h4">{count}</Typography>
  </Container>
);

// The About page component
const AboutPage = () => (
  <Container maxWidth="md" sx={{ mt: 4 }}>
    <Typography variant="h3" gutterBottom>
      About Us
    </Typography>
    <Typography variant="body1">
      We are building a fantastic application using React, Vite, and MUI.
    </Typography>
  </Container>
);

// The Contact page component
const ContactPage = () => (
  <Container maxWidth="md" sx={{ mt: 4 }}>
    <Typography variant="h3" gutterBottom>
      Contact Us
    </Typography>
    <Typography variant="body1">
      Feel free to reach out to us at contact@example.com.
    </Typography>
  </Container>
);

// The 404 Not Found page component
const NotFoundPage = () => (
  <Container maxWidth="md" sx={{ mt: 4 }}>
    <Typography variant="h3" gutterBottom>
      404 - Page Not Found
    </Typography>
    <Typography variant="body1">
      The page you're looking for does not exist.
    </Typography>
  </Container>
);

// --- The Main App Component ---

const theme = createTheme({
  palette: {
    primary: {
      main: "#556cd6",
    },
    secondary: {
      main: "#19857b",
    },
  },
});

const App = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState(
    "Waiting for message from main process..."
  );

  useEffect(() => {
    if (window.api) {
      console.log("API is available:", window.api.myName);
      setMessage(`Message from main process: ${window.api.myName}`);
      getAppPath();
    }
  }, []);

  const getAppPath = async () => {
    const appPath = await window.api.getAppPath();
    console.log("App path:", appPath);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppBar position="static">
          <Toolbar>
            <Button color="inherit" component={RouterLink} to="/">
              Home
            </Button>
            <Button color="inherit" component={RouterLink} to="/about">
              About
            </Button>
            <Button color="inherit" component={RouterLink} to="/contact">
              Contact
            </Button>
          </Toolbar>
        </AppBar>

        <Routes>
          <Route
            path="/"
            element={<HomePage count={count} setCount={setCount} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
