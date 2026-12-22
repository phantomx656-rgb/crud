import axios from "axios";
import { Box, Button, Typography } from "@mui/material";

const API = "https://to-dos-api.softclub.tj/api/users";

export type User = {
  id: number;
  name: string;
  age: number;
  status: boolean;
};

export default function Users({ users, onDeleted }: { users: User[]; onDeleted: () => void }) {
  async function deleteUser(id: number) {
    try {
      await axios.delete(`${API}/${id}`);
      onDeleted();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <Box sx={{ maxWidth: "600px", mx: "auto", p: "20px" }}>
      {users.map((user) => (
        <Box key={user.id} sx={{ p: "12px", mb: "10px", border: "1px solid #ccc", borderRadius: "8px" }}>
          <Typography sx={{ fontWeight: 700 }}>{user.name}</Typography>
          <Typography>Age: {user.age}</Typography>
          <Typography sx={{ color: user.status ? "green" : "gray" }}>{user.status ? "Active" : "Inactive"}</Typography>
          <Button variant="outlined" color="error" onClick={() => deleteUser(user.id)}>Delete</Button>
        </Box>
      ))}
    </Box>
  );
}
