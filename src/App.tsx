import { Footer, Header } from "./components/Chrome";
import { CaseStudy } from "./pages/CaseStudy";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { RouterProvider } from "./lib/router";
import { useRouter } from "./lib/routerContext";

function Routes() {
  const { path } = useRouter();
  const work = path.match(/^\/work\/([a-z0-9-]+)$/);
  if (path === "/") return <Home />;
  if (work) return <CaseStudy key={work[1]} slug={work[1]} />;
  return <NotFound />;
}

export default function App() {
  return (
    <RouterProvider>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes />
      </main>
      <Footer />
    </RouterProvider>
  );
}
