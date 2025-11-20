import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width || 11}
      height={props.height || 14}
      viewBox='0 0 11 14'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path d='M11 14c-2-1-3-3-3-5V0H0v11c3 3 8 3 11 3z' fill={props.color || '#7070DA'} />
    </svg>
  )
}

export default SvgComponent
