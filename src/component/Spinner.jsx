import React from 'react'

const Spinner = () => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        color: 'white',
        backgroundColor: 'black',
        padding: '10px',
        borderRadius: '5px',
        textAlign: 'center'
      }}
    >Loading...</div>
  )
}

export default Spinner