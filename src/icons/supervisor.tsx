import * as React from 'react'
import { IIconProps } from 'types'

const SupervisorSvg = (props: IIconProps) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={props.width || 24}
    height={props.height || 24}
    fill='none'
    viewBox='0 0 24 24'
    {...props}
  >
    <path
      stroke={props.color || '#B1B5C4'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='M11 15H7a4 4 0 0 0-4 4v1'
    />
    <circle
      cx={11}
      cy={7}
      r={4}
      stroke={props.color || '#B1B5C4'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
    />
    <path
      stroke={props.color || '#B1B5C4'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='M22 16.5a3.5 3.5 0 0 1-3.5 3.5 3.46 3.46 0 0 1-1.023-.17M18.5 13a3.5 3.5 0 0 1 3.5 3.5M15.169 17.52A3.461 3.461 0 0 1 15 16.5a3.5 3.5 0 0 1 3.5-3.5M15.169 17.52l-1.897 1.9a.939.939 0 0 0-.272.66v.987c0 .515.418.933.933.933h.992a.927.927 0 0 0 .66-.274l1.892-1.896M18.55 16.5a.05.05 0 1 1-.1 0 .05.05 0 0 1 .1 0'
    />
  </svg>
)

export default SupervisorSvg
