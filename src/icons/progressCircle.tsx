import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <circle cx={10} cy={10} r={7.5} stroke='#23262F' strokeWidth={1.5} strokeLinecap='round' strokeLinejoin='round' />
      <path
        d='M13.75 8.125l-3.282 3.282-1.875-1.875-2.343 2.343'
        stroke={props.color || '#23262F'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M11.407 8.125h2.343v2.343'
        stroke={props.color || '#23262F'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
