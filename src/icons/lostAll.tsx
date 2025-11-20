import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 24}
      height={props.height ?? 24}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <g
        clipPath='url(#clip0_10517_241940)'
        stroke={props.color ?? '#E92857'}
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M20.5 6.5l-3-3M7.5 16a2.498 2.498 0 012.289-1.5h4.422c.993 0 1.892.59 2.289 1.5' />
        <circle cx={12} cy={9.5} r={2.5} />
        <path d='M20.5 3.5l-3 3M21 11v4a6 6 0 01-6 6H9a6 6 0 01-6-6V9a6 6 0 016-6h4' />
      </g>
      <defs>
        <clipPath id='clip0_10517_241940'>
          <path fill='#fff' d='M0 0H24V24H0z' />
        </clipPath>
      </defs>
    </svg>
  )
}

export default SvgComponent
