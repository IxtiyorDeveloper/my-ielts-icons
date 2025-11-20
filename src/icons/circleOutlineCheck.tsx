import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={props.width || 12}
    height={props.height || 13}
    fill='none'
    viewBox='0 0 12 13'
    {...props}
  >
    <g
      fill={props.color || '#B1B5C4'}
      fillRule='evenodd'
      stroke={props.color || '#B1B5C4'}
      strokeWidth={0.3}
      clipPath='url(#a)'
      clipRule='evenodd'
    >
      <path
        d='m5.357 7.605 2.628-2.628a.375.375 0 0 1 .53.53L5.622 8.4a.375.375 0 0 1-.53 0L3.485 6.793a.375.375 0 0 1 .53-.53l1.342 1.342Z' />
      <path
        d='M8.917 9.417a4.127 4.127 0 0 1-5.834 0 4.127 4.127 0 0 1 0-5.834 4.127 4.127 0 0 1 5.834 0 4.129 4.129 0 0 1 .806 4.695.375.375 0 0 0 .677.323 4.88 4.88 0 0 0-.953-5.548 4.877 4.877 0 0 0-6.894 0 4.877 4.877 0 0 0 0 6.894 4.877 4.877 0 0 0 6.894 0 .375.375 0 0 0-.53-.53Z' />
    </g>
    <defs>
      <clipPath id='a'>
        <path fill='#fff' d='M0 .5h12v12H0z' />
      </clipPath>
    </defs>
  </svg>
)

export default SvgComponent
