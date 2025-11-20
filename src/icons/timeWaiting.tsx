import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const TimeWaitingSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    fill='none'
    viewBox='0 0 20 20'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M11.196 2.556a7.496 7.496 0 1 1-8.637 8.637M2.555 8.694c.078-.464.2-.92.364-1.361M5.163 4.165c-.364.3-.698.635-.999 1M8.694 2.556c-.465.078-.92.2-1.362.365'
      stroke={props.color || '#23262F'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M6.668 10.417h3.75V5.834'
      stroke={props.color || '#23262F'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default TimeWaitingSvg
