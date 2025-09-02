import {type FC } from 'react';
import  SessionCard from './SessionCard'
import { type Session } from '../../Utilities/types'

type SessionListProps = {
  sessions: Session[]
}

const SessionList: FC<SessionListProps> = ({sessions}) => {
  console.log(sessions, 'ping')
  
  return (
    <section>
      <ul id='sessions-list'>
        {sessions && sessions.map(session => 
            <li key={`item-${session.id}`}>
              <SessionCard title={session.title} summary={session.summary} image={session.image} id={session.id}/>
            </li>        
          )}
      </ul>
    </section>
  )
}

export default SessionList;