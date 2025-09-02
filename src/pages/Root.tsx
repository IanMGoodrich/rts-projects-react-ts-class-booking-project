import { Outlet } from 'react-router-dom';
import MainHeader from '../components/Navigation/MainHeader';
import SessionsContextProvider from '../Store/sessions-context';
export default function Root() {
  return (
  <SessionsContextProvider>
    <MainHeader text='React Mentoring'/>
    <Outlet />
  </SessionsContextProvider>
  );
}
