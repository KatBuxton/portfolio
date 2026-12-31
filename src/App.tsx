import {BrowserRouter, Route, Routes} from "react-router-dom";
import {Homepage} from "./components/Homepage";
import ProjectDetailPage from "./components/ProjectDetailPage";
import {NotFoundPage} from "./components/NotFoundPage";
import {ScrollToHash} from "./components/ScrollToHash";

export default function App() {
  return (
      <BrowserRouter>
          <ScrollToHash />
          <Routes>
              <Route path="/" element={<Homepage />}/>
              <Route path="/project/:slug" element={<ProjectDetailPage />}/>
              <Route path="*" element={<NotFoundPage />}/>
          </Routes>
      </BrowserRouter>
  )
}
