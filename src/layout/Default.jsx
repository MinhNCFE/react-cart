import React from 'react'
import HeaderProduct from './HeaderProduct'
import { Outlet } from 'react-router-dom'

function Default() {
  return (
    <>
        <HeaderProduct />
        <Outlet />
    </>
  )
}

export default Default