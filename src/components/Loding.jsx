import React from 'react'
import Spinner from 'react-bootstrap/Spinner';

export default function Loding() {
  return (
    <div className='loder'>
      <Spinner animation="border" variant="primary" />
    </div>
  )
}
