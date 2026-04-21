import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import GamesPage from "./pages/GamesPage";
import ComparePage from "./pages/ComparePage";
import Dashboard from "./pages/Dashboard";
import ExamModePage from "./pages/ExamModePage";
import ExplanationLabPage from "./pages/ExplanationLabPage";
import FlashcardsPage from "./pages/FlashcardsPage";
import FoundationsRepairPage from "./pages/FoundationsRepairPage";
import NotesPage from "./pages/NotesPage";
import QuizPage from "./pages/QuizPage";
import StudyPage from "./pages/StudyPage";
import SubnettingPage from "./pages/SubnettingPage";

function NotFoundPage() {
  return (
    <div className="card text-center">
      <h1 className="section-title">Page not found</h1>
      <p className="subtle mt-2">That route does not exist in the study app.</p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/study" element={<StudyPage />} />
        <Route path="/study/:chapterId" element={<StudyPage />} />
        <Route path="/repair" element={<FoundationsRepairPage />} />
        <Route path="/repair/:repairId" element={<FoundationsRepairPage />} />
        <Route path="/flashcards" element={<FlashcardsPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/subnetting" element={<SubnettingPage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/compare/:compareId" element={<ComparePage />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/explanation" element={<ExplanationLabPage />} />
        <Route path="/exam" element={<ExamModePage />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
}
