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
        d='M17.42 9.025a1.168 1.168 0 01-1.102.716h-1.36l-3.598 3.575v1.405a1.169 1.169 0 01-1.994.826L7.301 13.48l-3.856 3.856a.55.55 0 01-.782 0 .551.551 0 010-.782l3.856-3.856-2.038-2.066a1.168 1.168 0 01.82-1.971h1.4l3.558-3.597V3.67a1.162 1.162 0 011.988-.826l4.908 4.908a1.162 1.162 0 01.264 1.272z'
        fill={props.color || '#777E90'}
      />
    </svg>
  )
}

export default SvgComponent
