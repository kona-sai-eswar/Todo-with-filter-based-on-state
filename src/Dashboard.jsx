import { Link, Outlet } from "react-router-dom";

export default function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <nav>
        <Link to="reports">Reports</Link> |{" "}
        <Link to="financial-data">Financial Data</Link>
      </nav>
      <hr />
      {/* Nested dashboard routes render here */}
      <Outlet />
    </div>
  );
}
