import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const EssentialSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 16}
    height={props.height || 16}
    viewBox='0 0 16 16'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M8 5.333A.167.167 0 1 0 8 5.666a.167.167 0 0 0-.002-.333'
      stroke={props.color ?? '#353945'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      clipRule='evenodd'
      d='M8 14v0a6 6 0 0 1-6-6v0a6 6 0 0 1 6-6v0a6 6 0 0 1 6 6v0a6 6 0 0 1-6 6Z'
      stroke={props.color ?? '#353945'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M8 8v3.333'
      stroke={props.color ?? '#353945'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default EssentialSvg
