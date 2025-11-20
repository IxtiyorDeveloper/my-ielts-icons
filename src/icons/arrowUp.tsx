import * as React from 'react'
import { IIconProps } from '../types'

const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={props.width ?? 32}
    height={props.height ?? 32}
    viewBox='0 0 32 32'
    fill='none'
    {...props}
  >
    <path
      stroke={props.color ?? '#323232'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={2}
      d='m10.668 18.666 5.333-5.333 5.334 5.333'
    />
  </svg>
)
export default SvgComponent
