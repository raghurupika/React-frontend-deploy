// import { useAuth } from "./AuthContext";
// import Login from "./Login";
// import Students from "./Students";

// const App = () => {
//   const { token, user, logout } = useAuth();

//   return (
//     <div>
//       <header
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           padding: "10px 20px",
//           borderBottom: "1px solid #ddd",
//         }}
//       >
//         <h1>Task4React Frontend</h1>
//         <div>
//           {user && (
//             <>
//               <span style={{ marginRight: 10 }}>
//                 {user.username} ({user.role})
//               </span>
//               <button onClick={logout}>Logout</button>
//             </>
//           )}
//         </div>
//       </header>

//       {!token ? <Login /> : <Students />}
//     </div>
//   );
// };

// export default App;


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
