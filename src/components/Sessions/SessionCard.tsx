import { type FC } from 'react';
import Button from '../UI/Button';

type SessionCardProps = {
    id: string,
    title: string,
    summary: string,
    image: string,
}

const SessionCard: FC<SessionCardProps> = ({id, title, summary, image}) => {

  return (
    <section className='session-item'>
      <img src={image} alt={title}/>
      <div className='session-data'>
        <h3>{title}</h3>
        <p>{summary}</p>
        <div className='actions'>
          <Button to={id}>Learn More</Button>
        </div>
      </div>
    </section>
  )
}

export default SessionCard;