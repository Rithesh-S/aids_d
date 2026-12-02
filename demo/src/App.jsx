import React, { useEffect, useState } from 'react'

const App = () => {
  const [value, setValue] = useState(0)
  useEffect(() => {
    console.log(value)
  },[value])

  return (
    <>
      <div className='bg-amber-50 h-dvh flex justify-center space-x-4 items-center'>
        <button className='border text-5xl p-4 rounded-md bg-green-800 text-amber-50' onClick={() => setValue(e => e+1)}>+</button>
        { value >= 0 
          ?
           (<p className='text-7xl text-blue-800'>{value}</p>) 
          :
           (<p className='text-7xl text-red-800'>{value}</p>)
        }
        <button className='border text-5xl p-4 rounded-md bg-green-800 text-amber-50' onClick={() => setValue(e => e-1)}>-</button>
      </div>
    </>
  )
}

// condition ? true-case : false-case

export default App