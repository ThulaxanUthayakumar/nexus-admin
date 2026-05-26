import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import type { User, Role } from "@/types";
import { MOCK_USERS } from "@/lib/mock-data";

interface UsersState {
  list: User[];
  status: "idle" | "loading" | "failed";
  total: number;
  search: string;
  roleFilter: string;
}

const initialState: UsersState = {
  list: [],
  status: "idle",
  total: 0,
  search: "",
  roleFilter: "All",
};

export const fetchUsers = createAsyncThunk("users/fetchAll", async () => {
  // Simulate API delay
  await new Promise((r) => setTimeout(r, 400));
  return { users: MOCK_USERS, total: MOCK_USERS.length };
});

export const updateUserRole = createAsyncThunk(
  "users/updateRole",
  async ({ id, role }: { id: string; role: Role }) => {
    await new Promise((r) => setTimeout(r, 200));
    const user = MOCK_USERS.find((u) => u.id === id);
    if (!user) throw new Error("User not found");
    return { ...user, role };
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    removeUser(state, action: PayloadAction<string>) {
      state.list  = state.list.filter((u) => u.id !== action.payload);
      state.total = state.total - 1;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setRoleFilter(state, action: PayloadAction<string>) {
      state.roleFilter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending,   (s) => { s.status = "loading"; })
      .addCase(fetchUsers.fulfilled, (s, { payload }) => {
        s.status = "idle";
        s.list   = payload.users;
        s.total  = payload.total;
      })
      .addCase(fetchUsers.rejected,  (s) => { s.status = "failed"; })
      .addCase(updateUserRole.fulfilled, (s, { payload }) => {
        const idx = s.list.findIndex((u) => u.id === payload.id);
        if (idx !== -1) s.list[idx] = payload;
      });
  },
});

export const { removeUser, setSearch, setRoleFilter } = usersSlice.actions;
export default usersSlice.reducer;
