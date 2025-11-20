import * as React from 'react'
import { IIconProps } from '../types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={57} height={56} viewBox='0 0 57 56' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <circle
        cx={19.1624}
        cy={19.8577}
        r={8.14673}
        stroke={props.color ?? '#7B5900'}
        strokeWidth={props.width ?? 4}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <circle
        cx={40.1717}
        cy={22.1717}
        r={5.83576}
        stroke={props.color ?? '#7B5900'}
        strokeWidth={props.width ?? 4}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M5.156 46.68v-2.375a9.297 9.297 0 019.298-9.297h9.416a9.297 9.297 0 019.298 9.297v2.374M40.172 35.008h2.572a9.297 9.297 0 019.298 9.297v2.374'
        stroke={props.color ?? '#7B5900'}
        strokeWidth={props.width ?? 4}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
