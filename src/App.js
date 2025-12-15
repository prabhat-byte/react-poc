import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import EmployeeDetails from './components/EmployeeDetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/employee" element={<EmployeeDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;