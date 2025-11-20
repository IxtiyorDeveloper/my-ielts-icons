import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const ChevronRightSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 16}
    height={props.height || 16}
    fill='none'
    viewBox='0 0 16 16'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='m5 2 6 6-6 6'
      stroke={props.color || '#777E91'}
      strokeWidth={2}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default ChevronRightSvg
