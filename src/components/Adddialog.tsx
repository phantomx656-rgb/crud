import { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from "@mui/material";

export type NewUser = {
  name: string;
  age: number;
  status: boolean;
};

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (user: NewUser) => Promise<boolean>;
};

export default function Adddialog({ open, onClose, onSave }: Props) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [status, setStatus] = useState("true");

  async function save() {
    if (!name.trim() || !age) return;
    const saved = await onSave({ name, age: Number(age), status: status === "true" });
    if (!saved) return;
    setName("");
    setAge("");
    setStatus("true");
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Add user</DialogTitle>
      <DialogContent>
        <TextField fullWidth margin="dense" label="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <TextField fullWidth margin="dense" label="Age" type="number" value={age} onChange={(e) => setAge(e.target.value)} />
        <TextField fullWidth margin="dense" select label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <MenuItem value="true">Active</MenuItem>
          <MenuItem value="false">Inactive</MenuItem>
        </TextField>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={save}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}
