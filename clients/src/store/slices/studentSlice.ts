import axios from "axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Student, StudentState } from "./features/students/type";

const initialState: StudentState = {
  students: [],
  loading: false,
  error: null,
};

export const getAllStudents = createAsyncThunk<Student[]>(
  "student/getAllStudents",
  async () => {
    const res = await axios.get<Student[]>("http://localhost:8080/students");
    return res.data;
  }
);

export const postStudent = createAsyncThunk<Student, Student>(
  "student/postStudent",
  async (newStudent) => {
    const res = await axios.post<Student>("http://localhost:8080/students", newStudent);
    return res.data;
  }
);

export const deleteStudent = createAsyncThunk<string, string>(
  "student/deleteStudent",
  async (id) => {
    await axios.delete(`http://localhost:8080/students/${id}`);
    return id;
  }
);

export const editStudent = createAsyncThunk<Student, Student>(
  "student/editStudent",
  async (newStudent) => {
    const res = await axios.patch<Student>(`http://localhost:8080/students/${newStudent.id}`, newStudent);
    return res.data;
  }
);

const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllStudents.fulfilled, (state, action) => {
        state.students = action.payload;
        state.loading = false;
      })
      .addCase(getAllStudents.rejected, (state) => {
        state.loading = false;
        state.error = "Lỗi khi lấy student!";
      })
      .addCase(postStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.students.push(action.payload);
      })
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.students = state.students.filter(
          (item) => item.id !== action.payload
        );
      })
      .addCase(editStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.students = state.students.map((item) =>
          item.id === action.payload.id ? action.payload : item
        );
      });
  },
});

export default studentSlice.reducer;