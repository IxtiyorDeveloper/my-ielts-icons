import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width || 20}
      height={props.height || 20}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M5.014 3.253a.834.834 0 00-.834.834v9.166h-2.5l3.333 3.334 3.333-3.334h-2.5V4.087a.834.834 0 00-.832-.834zm5.832.834a.834.834 0 000 1.666h6.667a.834.834 0 000-1.666h-6.667zm0 3.333a.834.834 0 000 1.667h5a.834.834 0 000-1.667h-5zm0 3.333a.834.834 0 000 1.667h3.334a.834.834 0 000-1.667h-3.334zm0 3.334a.834.834 0 000 1.666h1.668a.834.834 0 000-1.666h-1.668z'
        fill={props.color || '#777E90'}
      />
    </svg>
  )
}

export default SvgComponent
