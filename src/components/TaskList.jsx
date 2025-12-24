import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Box,
  List,
  ListItem,
  ListItemText,
  Button,
  Typography,
  CircularProgress,
  Alert,
  MenuItem,
  TextField,
  Chip,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import {
  fetchToDo,
  deleteTask,
  setFilter,
  clearError,
} from "../Redux/slice/taskSlice";
import EditTask from "./EditTask";

const TaskList = () => {
  const tasks = useSelector((state) => state.tasks.tasks);
  const loading = useSelector((state) => state.tasks.loading);
  const error = useSelector((state) => state.tasks.error);
  const status = useSelector((state) => state.tasks.status);
  const dispatch = useDispatch();

  const [editingTask, setEditingTask] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchToDo());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      dispatch(deleteTask(id));
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setIsEditOpen(true);
  };

  const handleCloseEdit = () => {
    setIsEditOpen(false);
    setEditingTask(null);
  };

  const handleCloseError = () => {
    dispatch(clearError());
  };

  const filteredTasks = tasks.filter((task) => {
    if (status === "All") return true;
    return task.status === status;
  });

  const getStatusColor = (taskStatus) => {
    switch (taskStatus) {
      case "Completed":
        return "success";
      case "In Progress":
        return "info";
      default:
        return "warning";
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {error && (
        <Alert
          severity="warning"
          sx={{ mb: 2 }}
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={handleCloseError}
            >
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
        >
          {error}
        </Alert>
      )}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Tasks ({filteredTasks.length})
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Filter:
          </Typography>
          <TextField
            select
            size="small"
            value={status}
            onChange={(e) => dispatch(setFilter(e.target.value))}
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="To Do">To Do</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
          </TextField>
        </Box>
      </Box>

      <List>
        {filteredTasks.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <Typography color="text.secondary" variant="body1">
              {tasks.length === 0
                ? "No tasks yet. Add your first task above!"
                : `No tasks with status "${status}"`}
            </Typography>
          </Box>
        ) : (
          filteredTasks.map((task) => (
            <ListItem
              key={task.id}
              sx={{
                bgcolor: "background.paper",
                mb: 1,
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
                "&:hover": {
                  boxShadow: 2,
                },
              }}
              secondaryAction={
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => handleEditClick(task)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => handleDelete(task.id)}
                  >
                    Delete
                  </Button>
                </Box>
              }
            >
              <Box sx={{ flex: 1, pr: 2 }}>
                <Typography variant="body1" fontWeight="medium" sx={{ mb: 1 }}>
                  {task.title}
                </Typography>

                {task.description && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    {task.description}
                  </Typography>
                )}

                <Chip
                  label={`Status: ${task.status}`}
                  size="small"
                  color={getStatusColor(task.status)}
                />
              </Box>
            </ListItem>
          ))
        )}
      </List>

      {editingTask && (
        <EditTask
          task={editingTask}
          isOpen={isEditOpen}
          onClose={handleCloseEdit}
        />
      )}
    </Box>
  );
};

export default TaskList;
