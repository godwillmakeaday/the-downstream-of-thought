import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Essay } from "./pages/Essay";
import { Model } from "./pages/Model";
import { Crossing } from "./pages/Crossing";
import { Watershed } from "./pages/Watershed";
import { Chamber } from "./pages/Chamber";
import { NotFound } from "./pages/NotFound";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/essay" element={<Essay />} />
        <Route path="/model" element={<Model />} />
        <Route path="/crossing" element={<Crossing />} />
        <Route path="/watershed" element={<Watershed />} />
        <Route path="/upstream-chamber" element={<Chamber />} />
        <Route path="/chamber" element={<Chamber />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
