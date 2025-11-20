import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width ?? 24}
      height={props.height ?? 24}
      viewBox='0 0 24 24'
      fill='none'
      {...props}
    >
      <g clipPath='url(#clip0_9563_227778)'>
        <path
          d='M21 6h-6a1 1 0 000 2h5.586l-6.562 6.562a1.45 1.45 0 01-2.047 0l-2.54-2.539a3.451 3.451 0 00-4.874 0l-4.27 4.27a1 1 0 101.414 1.414l4.27-4.27c.547-.547 1.5-.547 2.047 0l2.539 2.539a3.451 3.451 0 004.875 0L22 9.414V15a1 1 0 002 0V9C24 7.346 22.654 6 21 6z'
          fill={props.color ?? '#FF5247'}
        />
      </g>
      <defs>
        <clipPath id='clip0_9563_227778'>
          <path fill={props.bgColor ?? '#fff'} d='M0 0H24V24H0z' />
        </clipPath>
      </defs>
    </svg>
  )
}

export default SvgComponent
