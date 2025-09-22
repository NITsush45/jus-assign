import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UIDevAssignment from './components/cover/page'; 
import Dashboard from './components/dashboard/page';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UIDevAssignment />} />
        <Route path="/dashbright" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
