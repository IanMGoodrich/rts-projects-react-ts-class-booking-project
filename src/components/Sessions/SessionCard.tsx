import { type FC } from 'react';
import Button from '../UI/Button';
import { type ListType } from './SessionList';
import { useSessionsContext } from '../../Hooks/sessions-provider';


type SessionCardProps = {
    id: string;
    title: string;
    summary: string;
    description: string;
    duration?: number;
    date: string;
    image: string;
    variant: ListType,
}

type DefaultCardProps = Pick<SessionCardProps, 'id' | 'title' | 'summary' | 'image' | 'date' | 'duration'>;
type BookedCardProps = Pick<SessionCardProps, 'id' | 'title' | 'image' | 'date'>;


const DefaultTemplate = ({id, title, summary, image, date, duration}:DefaultCardProps) =>  {
  return (
    <section className='session-item default'>
      <img src={image} alt={title}/>
      <div className='session-data'>
        <h3>{title}</h3>
        <p>{summary}</p>
        <p>Class duration: <span>{duration} hrs</span></p>
        <p>Class available: <span>{date}</span></p>
        <div className='actions'>
          <Button to={id}>Learn More</Button>
        </div>
      </div>
    </section>
  )
}

const BookedTemplate = ({id, title, date, image}:BookedCardProps) =>  {
  const {cancelSession} = useSessionsContext()
  return (
    <section className='session-item booked'>
      <img src={image} alt={title}/>
      <div className='session-data'>
        <h3>{title}</h3>
        <p>Class available: <span>{date}</span></p>
        <div className='actions'>
          <Button onClick={() => cancelSession(id)}>Cancel Session</Button>
        </div>
      </div>
    </section>
  )
}

const SessionCard: FC<SessionCardProps> = ({variant, ...rest}) => {  
  if (variant === 'booked') {
    return (
      <BookedTemplate {...rest} />
    )
  }
  return (
    <DefaultTemplate {...rest} />
  )
}

export default SessionCard;