import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 16}
      height={props.height ?? 17}
      viewBox='0 0 16 17'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M5 2.5v2M11 2.5v2'
        stroke={props.color ?? '#fff'}
        strokeWidth={1.2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <rect
        x={2}
        y={3.5}
        width={12}
        height={11}
        rx={3}
        stroke={props.color ?? '#fff'}
        strokeWidth={1.2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M11.033 7.17a.033.033 0 10-.067 0 .033.033 0 00.067 0M8.033 7.17a.033.033 0 10-.067 0 .033.033 0 00.067 0M10.667 10.912V9.578H9.334'
        stroke={props.color ?? '#fff'}
        strokeWidth={1.2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M5.334 10.1a3.283 3.283 0 003.988.67 2.94 2.94 0 001.176-1.176M5.033 7.17a.033.033 0 10-.067 0 .033.033 0 00.067 0'
        stroke={props.color ?? '#fff'}
        strokeWidth={1.2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
