import { Navigate, Route, Routes } from "react-router-dom";
import Header from "components/layout/Header";
import MainPage from "pages/MainPage";
import ChordApplicaturePage from "pages/ChordApplicaturePage";
import NotFoundPage from "pages/NotFoundPage";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/chord-applicature" element={<ChordApplicaturePage />} />
        <Route path="/not-found" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/not-found" replace />} />
      </Routes>
    </>
  );
}
