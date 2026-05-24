import { Router, Route, Switch } from "wouter";
import Nav from "./components/Nav";
import MainStoryPage from "./pages/MainStoryPage";
import EssaysIndexPage from "./pages/EssaysIndexPage";
import EssayPage from "./pages/EssayPage";

function App() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <Router base={base}>
      <Nav />
      <Switch>
        <Route path="/" component={MainStoryPage} />
        <Route path="/essays" component={EssaysIndexPage} />
        <Route path="/essays/:slug" component={EssayPage} />
      </Switch>
    </Router>
  );
}

export default App;
