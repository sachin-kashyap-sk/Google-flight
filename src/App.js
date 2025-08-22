import Layout from "./components/layout/Layout";
import { Routes, Route } from "react-router-dom";
import Flights from "./components/pages/Flights";

function App() {
  return (
    <div>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Flights />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
