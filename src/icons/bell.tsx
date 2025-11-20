import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 15}
      height={props.height ?? 16}
      viewBox='0 0 15 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M14 7.255a.667.667 0 01-.667-.667c0-1.87-.728-3.627-2.05-4.95a.666.666 0 11.943-.943 8.278 8.278 0 012.44 5.893.667.667 0 01-.666.667zm-13.333 0A.667.667 0 010 6.588C0 4.362.867 2.27 2.44.695a.666.666 0 11.943.943 6.954 6.954 0 00-2.05 4.95.667.667 0 01-.666.667z'
        fill={props.style?.color ?? '#E92857'}
      />
      <path
        d='M10 13.333a2.667 2.667 0 11-5.334 0 2.667 2.667 0 015.333 0zM7.332 2.667A.667.667 0 016.666 2V.667a.667.667 0 011.333 0V2a.667.667 0 01-.666.667z'
        fill={props.color ?? '#FFA000'}
      />
      <path
        d='M13.585 11.274A4.464 4.464 0 0112 7.858V6a4.672 4.672 0 00-4.666-4.667A4.672 4.672 0 002.666 6v1.858a4.47 4.47 0 01-1.592 3.422 1.162 1.162 0 00-.408.886c0 .644.523 1.167 1.167 1.167h11a1.168 1.168 0 00.752-2.059z'
        fill={props.bgColor ?? '#FFC107'}
      />
    </svg>
  )
}

export default SvgComponent
