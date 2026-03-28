// App.jsx
import { useState } from "react";
import "./App.css";
import Registration from "./Registration";
import HomePage from "./Home";

export default function App() {
  const [user, setUser] = useState(null); // null = not logged in

  return user ? (
    <HomePage user={user} onLogout={() => setUser(null)} />
  ) : (
    <Registration onLogin={setUser} />
  );
}