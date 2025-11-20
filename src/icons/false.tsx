import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? '24'}
      height={props.height ?? '24'}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path d='M5 5L19 19M5.00003 19L12 12L19 5' stroke='#FF5247' strokeWidth='1.5' strokeLinecap='round' />
    </svg>
  )
}

export default SvgComponent
