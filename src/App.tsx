import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Weather from "./components/Weather";
import StudentList from "./components/Students";
import StudentDetail from "./components/StudentDetail";
import News from "./components/News";



export default function Trangchu() {
  return (
    <Router>
      <nav>
        <Link to="/">Trang chủ</Link>
        <Link to="/bai1">Bài 1</Link>
        <Link to="/bai2">Bài 2</Link>
        <Link to="/bai3">Bài 3</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h2>Trang chủ</h2>} />
        <Route path="/bai1" element={<Weather/>} />
        <Route path="/bai2" element={<StudentList />} />
        <Route path="/bai2/:id" element={<StudentDetail />} />
        <Route path="/bai3" element={<News/>}/>
      </Routes>
    </Router>
  );
}
