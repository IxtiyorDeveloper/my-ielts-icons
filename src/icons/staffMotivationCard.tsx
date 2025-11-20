import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 80}
      height={props.height ?? 80}
      viewBox='0 0 80 80'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <g
        opacity={0.8}
        stroke={props.color ?? '#fff'}
        strokeWidth={4.6875}
        strokeMiterlimit={10}
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M58 42.339l-7-10.5-9.333 9.333L30 23.672' />
        <path d='M38.615 27.262L30 23.672v9.333' />
        <path d='M42.833 5C26.736 5 13.667 18.07 13.667 34.167l-7 10.5c1.166 2.333 4.666 4.666 7 4.666L18.822 64.8a5.834 5.834 0 007.379 3.689l10.62-3.54L39.333 75H65l-4.667-17.505C67.416 52.172 72 43.701 72 34.167 72 18.069 58.93 5 42.833 5z' />
      </g>
    </svg>
  )
}

export default SvgComponent
