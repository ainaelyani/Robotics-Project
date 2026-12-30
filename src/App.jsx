import { useEffect, useState } from 'react';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import VideoGallery from './pages/VideoGallery.jsx';
import Interactive from './pages/Interactive.jsx';
import Junior from './pages/Junior.jsx';
import HighSchool from './pages/HighSchool.jsx';
import Undergraduate from './pages/Undergraduate.jsx';
import Reflection from './pages/Reflection.jsx';

// Hash-based routes (#/high-school) work when the site is opened from a local file.
const ROUTES = {
  '/': Home,
  '/videos': VideoGallery,
  '/interactive': Interactive,
  '/junior': Junior,
  '/high-school': HighSchool,
  '/undergraduate': Undergraduate,
  '/reflection': Reflection,
};

function currentRoute() {
  return window.location.hash.replace(/^#/, '') || '/';
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);

  useEffect(() => {
    const onChange = () => {
      setRoute(currentRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const Page = ROUTES[route] || Home;
  return (
    <Layout route={route}>
      <Page />
    </Layout>
  );
}
