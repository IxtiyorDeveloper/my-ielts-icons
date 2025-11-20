import * as React from 'react'
import { IIconProps } from '../types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        d='M15.4 1A3.6 3.6 0 0119 4.6v10.8a3.6 3.6 0 01-3.6 3.6H4.6A3.6 3.6 0 011 15.4V4.6A3.6 3.6 0 014.6 1h10.8zM6.774 6.073v1.37H9.18v6.485h1.642V7.442h2.405V6.073H6.774z'
        fill={props.color || '#44B26B'}
      />
    </svg>
  )
}

export default SvgComponent
