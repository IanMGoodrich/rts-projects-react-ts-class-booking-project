import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import HomePage from './pages/Home.tsx';
import SessionsPage from './pages/Sessions.tsx';
import BookedSessionsPage from './pages/BookedSessions.tsx';
import SessionPage from './pages/Session.tsx';
import Root from './pages/Root.tsx';

export const routes = [
      {
        index: true,
        element: <HomePage />,
      },
      { path: 'sessions', element: <SessionsPage /> },
      { path: 'sessions/:id', element: <SessionPage /> },
      { path: 'booked', element: <BookedSessionsPage />  },
]

const Router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    children: [
      ...routes
    ],
  },
]);

function App() {
  return (
    <RouterProvider router={Router} />
  )
}

export default App;
