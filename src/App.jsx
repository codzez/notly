import { HashRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";

const Layout = lazy(() => import("./components/Layout"));

const Home = lazy(() => import("./pages/Home"));
const Notes = lazy(() => import("./pages/Notes"));
const CreateNote = lazy(() => import("./pages/CreateNote"));
const EditNote = lazy(() => import("./pages/EditNote"));
const NoteDetails = lazy(() => import("./pages/NoteDetails"));
const Settings = lazy(() => import("./pages/Settings"));
const Profile = lazy(() => import("./pages/Profile"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Todos = lazy(() => import("./pages/Todos"));
const Tags = lazy(() => import("./pages/Tags"));

const Sketches = lazy(() => import("./pages/Sketches"));
const CreateSketch = lazy(() => import("./pages/CreateSketch"));
const EditSketch = lazy(() => import("./pages/EditSketch"));

import Loading from "./pages/Loading";
import ThemeProvider from "./components/ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />

              {/* Notes */}
              <Route path="/notes" element={<Notes />} />
              <Route path="/create" element={<CreateNote />} />
              <Route path="/notes/create" element={<CreateNote />} />
              <Route path="/notes/:id" element={<NoteDetails />} />
              <Route path="/notes/:id/edit" element={<EditNote />} />

              {/* Tags */}
              <Route path="/tags" element={<Tags />} />

              {/* Todos */}
              <Route path="/todos" element={<Todos />} />

              {/* Sketches */}
              <Route path="/sketches" element={<Sketches />} />
              <Route path="/sketches/create" element={<CreateSketch />} />
              <Route path="/sketches/:id/edit" element={<EditSketch />} />

              {/* Other */}
              <Route path="/settings" element={<Settings />} />
              <Route path="/profile" element={<Profile />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </HashRouter>
    </ThemeProvider>
  );
}

export default App;