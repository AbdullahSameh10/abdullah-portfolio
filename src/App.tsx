import { LazyMotion, domAnimation } from "framer-motion";
import { MainLayout } from "@Layouts/index";
import { Home } from "@Pages/index";

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MainLayout>
        <Home />
      </MainLayout>
    </LazyMotion>
  );
}
