import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { Student } from "../../features/students/types";

export const getAllStudents = createAsyncThunk("getAllStudents", async () => {
  try {
    const response = await axios.get("http://localhost:8080/students");
    return response.data;
  } catch (error) {
    console.log("Error", error);
    return [];
  }
});

export const addStudent = createAsyncThunk(
  "addStudent",
  async (student: Student) => {
    try {
      const response = await axios.post(
        "http://localhost:8080/students",
        student
      );
      return response.data;
    } catch (error) {
      console.log("Error", error);
      return [];
    }
  }
);

export const deleteStudent = createAsyncThunk(
  "deleteStudent",
  async (id: number) => {
    try {
      const response = await axios.delete(
        `http://localhost:8080/students/${id}`
      );
      return id;
    } catch (error) {
      console.log("Error", error);
      return [];
    }
  }
);

export const updateStudent = createAsyncThunk(
  "updateStudent",
  async ({ id, data }: { id: number; data: Student }) => {
    try {
      const response = await axios.patch(
        `http://localhost:8080/students/${id}`,
        data
      );
      return response.data;
    } catch (error) {
      console.log("Error", error);
      return [];
    }
  }
);

const studentSlice = createSlice({
  name: "student",
  initialState: {
    students: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllStudents.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllStudents.fulfilled, (state, action: any) => {
          state.loading = false;
          state.students = action.payload;
      })
      .addCase(addStudent.fulfilled, (state, action: any) => {
        state.students.push(action.payload);
      })
      .addCase(deleteStudent.fulfilled, (state, action: any) => {
        state.students = state.students.filter((s:any) => s.id !== action.payload);
      })
      .addCase(updateStudent.fulfilled, (state, action:any) => {
        const updated:any = action.payload;
        const index = state.students.findIndex((s:any) => s.id === updated.id);
        if (index !== -1) {
          state.students[index] = updated;
        }
      });
  },
});

export default studentSlice.reducer;
