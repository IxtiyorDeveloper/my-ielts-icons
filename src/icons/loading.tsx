import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width ?? '16'}
      height={props.height ?? '16'}
      viewBox='0 0 16 16'
      fill='none'
    >
      <path
        d='M8.00033 11.75V14.0033'
        stroke={props.color ?? '#323232'}
        strokeWidth='1.25'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M5.34643 10.6562L3.75977 12.2429'
        stroke={props.color ?? '#323232'}
        strokeWidth='1.25'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M4.25333 7.9974H2'
        stroke={props.color ?? '#323232'}
        strokeWidth='1.25'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M3.75977 3.75781L5.34643 5.34448'
        stroke={props.color ?? '#323232'}
        strokeWidth='1.25'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M8.00033 4V2'
        stroke={props.color ?? '#323232'}
        strokeWidth='1.25'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M11.1797 4.81781L12.2397 3.75781'
        stroke={props.color ?? '#323232'}
        strokeWidth='1.25'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M14 7.9974H13'
        stroke={props.color ?? '#323232'}
        strokeWidth='1.25'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M12.2405 12.2366L11.8871 11.8832'
        stroke={props.color ?? '#323232'}
        strokeWidth='1.25'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
