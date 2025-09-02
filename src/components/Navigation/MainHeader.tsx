import { type FC } from 'react';

type HeaderProps = {
  text: string;
}

type NavLink = {
  text: string,
  route: string,
}



const MainHeader: FC<HeaderProps> = ({ text }) => {

  const navLinks: NavLink[] = [
    {text: 'Our Mission', route: '/'},
    {text: 'Sessions', route: '/sessions'},
    {text: 'Upcoming Sessions', route: '/booked'}
  ]
  return (
    <header id="main-header">
      <h1>
        <a href='/'>{text}</a>
      </h1>
      <nav>
        <ul>
          {navLinks && navLinks.length && navLinks.map((link, index) => 
            <li key={`${link.text}-${index}`}>
              <a href={link.route}>{link.text}</a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );

};

export default MainHeader;