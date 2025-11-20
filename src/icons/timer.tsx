import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 16}
      height={props.height ?? 16}
      viewBox='0 0 16 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M8 8.905a.046.046 0 100 .092.046.046 0 000-.092M8 3.892V1.996'
        stroke={props.color ?? '#323232'}
        strokeWidth={1.25}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M8 3.89A5.055 5.055 0 118 14 5.055 5.055 0 018 3.89M6.736 1.998h2.531M13.555 4.395l-1-1 .5.5M2.445 4.395l1-1-.5.5'
        stroke={props.color ?? '#323232'}
        strokeWidth={1.25}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M10.248 8.905a.046.046 0 100 .092.046.046 0 000-.092M5.754 8.905a.046.046 0 100 .092.046.046 0 000-.092'
        stroke={props.color ?? '#323232'}
        strokeWidth={1.25}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
