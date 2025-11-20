import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width || 16}
      height={props.height || 16}
      viewBox='0 0 16 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M8.75 1.332a.75.75 0 01-.75.75 5.92 5.92 0 102.832.72.75.75 0 11.716-1.318A7.42 7.42 0 118 .582a.75.75 0 01.75.75z'
        fill={props.color || '#fff'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M10.438 1.758a.75.75 0 01.75-.75h2.947a.75.75 0 010 1.5h-2.197v2.198a.75.75 0 01-1.5 0V1.758z'
        fill={props.color || '#fff'}
      />
    </svg>
  )
}

export default SvgComponent
