import {type FC } from 'react';
import  SessionCard from './SessionCard'
import { type Session } from '../../Utilities/types'

export type ListType = 'booked' | 'default'

type SessionListProps = {
  sessions: Session[],
  isBooked: ListType,
}

const SessionList: FC<SessionListProps> = ({sessions, isBooked}) => {    
  return (
    <section>
      <ul id='sessions-list'>
        {sessions && sessions.map(session => 
            <li key={`item-${session.id}`}>
              <SessionCard variant={isBooked} title={session.title} date={session.date} summary={session.summary} image={session.image} description={session.description} duration={session.duration} id={session.id}/>
            </li>        
          )}
      </ul>
    </section>
  )
}

export default SessionList;