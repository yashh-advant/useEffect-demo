import React,{useState,useEffect} from 'react'

function ProgressBar() {

    const [timer,setTimer] = useState(5000)

    useEffect(() => {
      const progress = setInterval(() => {        
        setTimer(prev => prev - 10);
      },10)
  
      return () => {
        clearInterval(progress)
      }
    },[])

  return (
    <progress value={timer} max={5000} />
  )
}

export default ProgressBar