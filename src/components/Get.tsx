import { useEffect, useState } from "react";
import axios from "axios";
import Users, { type User } from "../components/Users";
import Add from "../components/Add";

const API = "https://to-dos-api.softclub.tj/api/users";

export default function Get() {
  const [users, setUsers] = useState<User[]>([]);

  async function getUsers() {
    try {
      const { data } = await axios.get(API);
      setUsers(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <>
      <Add onAdded={getUsers} />
      <Users users={users} onDeleted={getUsers} />
    </>
  );
}
