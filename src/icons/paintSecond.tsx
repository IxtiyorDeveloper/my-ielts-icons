import * as React from 'react'
import { IIconProps } from '../types'

const SvgComponent = (props: IIconProps) => (
  <svg xmlns='http://www.w3.org/2000/svg' width={props.width ?? 20} height={props.height ?? 20} fill='none' {...props}>
    <path
      stroke={props.color ?? '#777E91'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='M9.189 2.497a7.526 7.526 0 1 0 8.313 8.312M9.999 15.002v-.834M5 10h.834M13.536 13.537l-.59-.59M7.051 7.052l-.59-.59M6.462 13.537l.59-.59'
    />
    <path
      stroke={props.color ?? '#777E91'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='M15.307 2.188 11.209 6.28C9.794 7.705 10.695 9.3 10 10c.702-.698 2.3.203 3.72-1.21l4.098-4.092-.002-.001a1.777 1.777 0 0 0-2.513-2.514M16.462 7.29 12.711 3.54'
    />
  </svg>
)
export default SvgComponent
