import React from 'react'

const Title = ({text1,text2}) => {
  return (
   <h1 className='font-medium text-2xl'>
   {text1}
<span
  className="underline"
  style={{ color: 'rgba(220, 38, 38, 0.3)' }}
>
  {text2}
</span>

   </h1>
  )
}

export default Title
