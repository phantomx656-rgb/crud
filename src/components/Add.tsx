import { useState } from "react";
import axios from "axios";
import { Box, Button } from "@mui/material";
import AddDialog, { type NewUser } from "../components/Adddialog";

const API = "https://to-dos-api.softclub.tj/api/users";

export default function Add({ onAdded }: { onAdded: () => void }) {
  const [open, setOpen] = useState(false);

  async function addUser(user: NewUser) {
    try {
      await axios.post(API, user);
      onAdded();
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  }

  return (
    <Box sx={{ maxWidth: "600px", mx: "auto", px: "20px", pt: "20px" }}>
      <Button variant="contained" onClick={() => setOpen(true)}>Add user</Button>
      <AddDialog open={open} onClose={() => setOpen(false)} onSave={addUser} />
    </Box>
  );
}
