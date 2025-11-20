import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        d='M14.125 5.875a5.833 5.833 0 11-8.25 8.25 5.833 5.833 0 018.25-8.25'
        stroke={props.color || '#23262F'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M11.178 8.822a1.667 1.667 0 11-2.356 2.357 1.667 1.667 0 012.357-2.357M10 17.5v-3.333M10 2.5v3.333M5.833 10H2.5M17.5 10h-3.333'
        stroke={props.color || '#23262F'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
