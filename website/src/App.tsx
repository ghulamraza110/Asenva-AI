import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Demo } from "./pages/Demo";
import { Home } from "./pages/Home";
import { Industries } from "./pages/Industries";
import { NotFound } from "./pages/NotFound";
import { Product } from "./pages/Product";
import { Technology } from "./pages/Technology";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="product" element={<Product />} />
        <Route path="demo" element={<Demo />} />
        <Route path="technology" element={<Technology />} />
        <Route path="industries" element={<Industries />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
