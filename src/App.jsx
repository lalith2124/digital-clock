import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {setTime(new Date())}, 1000);
    return ()=> clearInterval(timerId);
  },[]);
 const formattedtime = time.toLocaleTimeString('en-US',
  {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <div className='clock-container'>
      <div className='clock'>
        {formattedtime}
      </div>
    </div>
  )
}

export default App
