import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 16}
      height={props.height ?? 16}
      viewBox='0 0 16 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <circle cx={8} cy={8} r={7.35} stroke={props.color ?? '#44B26B'} strokeWidth={1.3} />
      <path
        d='M11.199 5.8l-4.4 4.4-2-2'
        stroke={props.color ?? '#44B26B'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
