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
        fillRule='evenodd'
        clipRule='evenodd'
        d='M14.675 7.32a1.126 1.126 0 00-1.572 0L10 10.366 6.897 7.32a1.126 1.126 0 00-1.572 0 1.077 1.077 0 000 1.542l3.89 3.819a1.126 1.126 0 001.57 0l3.89-3.819a1.077 1.077 0 000-1.542z'
        fill={props.color || '#777E90'}
      />
    </svg>
  )
}

export default SvgComponent
