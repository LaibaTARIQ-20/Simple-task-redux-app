import React from "react";
import {
  Container,
  Paper,
  Typography,
  Box,
  CssBaseline,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

const theme = createTheme({
  palette: {
    primary: {
      main: "#5f51e8",
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          width: "100%",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: 4,
          px: 2,
        }}
      >
        <Container
          maxWidth="md"
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Paper
            elevation={6}
            sx={{
              p: 4,
              borderRadius: 3,
              width: "100%",
              maxWidth: "800px",
            }}
          >
            <Typography
              variant="h3"
              align="center"
              gutterBottom
              color="primary"
              sx={{ fontWeight: "bold", mb: 3 }}
            >
              Task Management App
            </Typography>

            {/* Add Task Form */}
            <AddTask />

            {/* Divider */}
            <Box
              sx={{ my: 3, borderTop: "2px solid", borderColor: "divider" }}
            />

            {/* Task List */}
            <TaskList />
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
