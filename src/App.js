import React, { useLayoutEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import SiteLayout from './components/SiteLayout';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import NotesPage, { NotebookPage, NoteChapterPage } from './pages/NotesPages';
import BlogPage, { BlogPostPage } from './pages/BlogPages';
import LibraryPage from './pages/LibraryPage';
import AboutPage from './pages/AboutPage';
import CareerPage from './pages/CareerPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

function initialTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (_) {}
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
  }, [theme]);

  return (
    <BrowserRouter>
      <SiteLayout theme={theme} onToggleTheme={() => setTheme(v => v === 'dark' ? 'light' : 'dark')}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/notes/:notebookSlug" element={<NotebookPage />} />
          <Route path="/notes/:notebookSlug/:chapterSlug" element={<NoteChapterPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/writing" element={<Navigate to="/blog" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </SiteLayout>
    </BrowserRouter>
  );
}
