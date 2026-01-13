import { useState, useEffect } from "react";

const Debounce = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [input, setInput] = useState("");

 
  useEffect(() => {
    const getUserData = async () => {
      const res = await fetch("https://dummyjson.com/users");
      const data = await res.json();
      setUsers(data.users);
      setFilteredUsers(data.users);
    };
    getUserData();
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      const result = users.filter((item) =>
        item.firstName.toLowerCase().includes(input.toLowerCase())
      );
      setFilteredUsers(result);
    }, 500); 

    return () => clearTimeout(timer);
  }, [input, users]);

  return (
    <>
      <h1>Debounce</h1>
      <h3>Search user</h3>

      <input
        placeholder="search user"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div>
        {filteredUsers.map((item) => (
          <div key={item.id}>{item.firstName}</div>
        ))}
      </div>
    </>
  );
};

export default Debounce;
