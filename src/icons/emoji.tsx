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
        d='M10 16.667a6.667 6.667 0 100-13.334 6.667 6.667 0 000 13.334zm0 1.666a8.333 8.333 0 100-16.666 8.333 8.333 0 000 16.666z'
        fill={props.color || '#D6D8DF'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M5.846 10.903a.833.833 0 011.098.43 3.334 3.334 0 006.112 0 .833.833 0 011.528.667 5 5 0 01-9.168 0 .833.833 0 01.43-1.097z'
        fill={props.color || '#D6D8DF'}
      />
      <path
        d='M7.5 7.5a.833.833 0 11-1.667 0 .833.833 0 011.667 0zM14.167 7.5a.833.833 0 11-1.667 0 .833.833 0 011.667 0z'
        fill={props.color || '#D6D8DF'}
      />
    </svg>
  )
}

export default SvgComponent
