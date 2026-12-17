import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { RouteSeo } from "./components/RouteSeo";
import Portfolio from "./pages/Portfolio";
import { ArticlePage, ProjectBriefing, ProjectsArchive, RouteMissing, WritingLibrary } from "./pages/PortfolioRoutes";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Portfolio} />
      <Route path={"/projects"} component={ProjectsArchive} />
      <Route path={"/projects/:slug"}>{(params) => <ProjectBriefing slug={params.slug} />}</Route>
      <Route path={"/blog"} component={WritingLibrary} />
      <Route path={"/blog/:slug"}>{(params) => <ArticlePage slug={params.slug} />}</Route>
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={() => <RouteMissing kind="Page" />} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <RouteSeo />
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
