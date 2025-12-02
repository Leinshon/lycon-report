import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import User001Report from './reports/user001';
import './App.css';

// 유저 보고서 목록 (새 유저 추가시 여기에 추가)
const userReports = [
  { id: 'user001', name: '홍길동', title: '은퇴 준비 현황 진단 보고서' },
];

function Home() {
  return (
    <div className="home">
      <h1>보고서 목록</h1>
      {userReports.length === 0 ? (
        <p className="no-reports">등록된 보고서가 없습니다.</p>
      ) : (
        <ul className="report-list">
          {userReports.map((user) => (
            <li key={user.id}>
              <Link to={`/report/${user.id}`}>
                {user.name} - {user.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report/user001" element={<User001Report />} />
      </Routes>
    </BrowserRouter>
  );
}
