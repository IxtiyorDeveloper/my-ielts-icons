import * as React from 'react'
import { IIconProps } from 'types'

const CheckSvg = (props: IIconProps) => (
  <svg width={props.width ?? 12} height={props.height ?? 12} fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
    <path
      d='m10 3.25-5.5 5.5L2 6.25'
      stroke={props.color ? props.color : '#323232'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default CheckSvg
