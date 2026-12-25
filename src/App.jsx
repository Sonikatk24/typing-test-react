import { useState } from 'react'
import { accuracy } from './logic.js'

export default function App() {
  const S='React makes user interfaces from small components.';
  const [t,set]=useState('');
  return <><p><b>{S}</b></p><textarea value={t} onChange={e=>set(e.target.value)}/><h2>Accuracy: {accuracy(S,t)}%</h2></>
}
