import { type FC, useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useSessionsContext } from '../../Hooks/sessions-provider';
type HeaderProps = {
  text: string;
}

type NavLink = {
  text: string,
  route: string,
}

const MainHeader: FC<HeaderProps> = ({ text }) => {
  const [bookedSessionsActive, setBookedSessionsActive] = useState(false);
  const { booked } = useSessionsContext()

  useEffect(() => {    
    if (booked.length && booked.length > 0) {
      return setBookedSessionsActive(true)
    } else {
      return setBookedSessionsActive(false)
    }
  },[booked])

  const navLinks: NavLink[] = [
    {text: 'Our Mission', route: '/'},
    {text: 'Sessions', route: '/sessions'}
  ]

  const bookedRoute: NavLink ={text: 'Upcoming Sessions', route: '/booked' };
  return (
    <header id="main-header">
      <h1>
        <a href='/'>{text}</a>
      </h1>
      <nav>
        <ul>
          {navLinks && navLinks.length && navLinks.map((link, index) => 
            <li key={`${link.text}-${index}`}>
              <NavLink to={link.route} className={({isActive}) => isActive ? 'active' : ''}>{link.text}</NavLink>
            </li>
          )}
          {bookedSessionsActive &&           
            <li key={`${bookedRoute.text}-1`}>
              <NavLink to={bookedRoute.route} className={({isActive}) => isActive ? 'active' : '' + 'booked'}>{bookedRoute.text}</NavLink>
            </li>
          }
        </ul>
      </nav>
    </header>
  );

};

export default MainHeader;