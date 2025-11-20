import * as React from 'react'
import { IIconProps } from 'types'

const RefreshSvg = (props: IIconProps) => (
  <svg width={props.width ?? 20} height={props.width ?? 20} fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
    <path
      d='M10 3.332a6.67 6.67 0 1 0 3.19.811'
      stroke={props.color ?? '#B1B5C4'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M13.188 6.706V3.758h2.947'
      stroke={props.color ?? '#B1B5C4'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default RefreshSvg
