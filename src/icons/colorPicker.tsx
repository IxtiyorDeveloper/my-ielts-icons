import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const ColorPickerSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={props.width || 20}
    height={props.height || 20}
    fill='none'
    viewBox='0 0 20 20'
    {...props}
  >
    <path
      stroke={props.color || '#777E91'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='M9.19 2.497a7.526 7.526 0 1 0 8.314 8.313M10 15.002v-.834M4.998 10h.834M13.537 13.537l-.59-.59M7.052 7.052l-.59-.59M6.463 13.537l.59-.59'
    />
    <path
      stroke={props.color || '#777E91'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='M15.307 2.188 11.209 6.28C9.794 7.705 10.695 9.3 10 10c.702-.697 2.3.204 3.72-1.209l4.098-4.093-.002-.001a1.777 1.777 0 0 0-2.513-2.513M16.462 7.29 12.71 3.54'
    />
  </svg>
)

export default ColorPickerSvg
