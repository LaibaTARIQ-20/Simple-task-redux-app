import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
  loading: false,
  status: "All",
  error: null,
};

// Fetch Tasks with retry logic
export const fetchToDo = createAsyncThunk(
  "tasks/fetchToDo",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.map((task) => ({
        id: task.id,
        title: task.title,
        description: "",
        status: task.completed ? "Completed" : "To Do",
      }));
    } catch (error) {
      console.error("Fetch error:", error);
      // Return empty array if fetch fails, so app still works
      return rejectWithValue(error.message);
    }
  }
);

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
      state.error = null; // Clear any previous errors
    },
    editTask: (state, action) => {
      state.tasks = state.tasks.map((task) =>
        task.id === action.payload.id ? action.payload : task
      );
      state.error = null;
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      state.error = null;
    },
    setFilter: (state, action) => {
      state.status = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchToDo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchToDo.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
        state.error = null;
      })
      .addCase(fetchToDo.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          "Failed to fetch tasks. You can still add tasks manually.";
        // Don't clear tasks array, so manually added tasks remain
      });
  },
});

export const { addTask, editTask, deleteTask, setFilter, clearError } =
  taskSlice.actions;
export default taskSlice.reducer;
