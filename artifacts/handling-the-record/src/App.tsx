import { Router, Route, Switch } from "wouter";
import Nav from "./components/Nav";
import MainStoryPage from "./pages/MainStoryPage";
import SubthreadsIndexPage from "./pages/SubthreadsIndexPage";
import SubthreadPage from "./pages/SubthreadPage";

function App() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <Router base={base}>
      <Nav />
      <Switch>
        <Route path="/" component={MainStoryPage} />
        <Route path="/subthreads" component={SubthreadsIndexPage} />
        <Route path="/subthreads/:slug" component={SubthreadPage} />
      </Switch>
    </Router>
  );
}

export default App;
