import Login from "./pages/Login";
import Employees from "./pages/Employees";

function App() {
  const token = localStorage.getItem("token");

  return <div>{token ? <Employees /> : <Login />}</div>;
}

export default App;