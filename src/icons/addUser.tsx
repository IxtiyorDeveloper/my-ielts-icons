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
      <circle
        cx='11.1666'
        cy='11.8333'
        r='2.83333'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M12 11.8333H10.3333'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='0.7'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M11.1666 11V12.6667'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='0.7'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M6.66667 10H4.66667C3.19391 10 2 11.1939 2 12.6667V13.3333'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <circle
        cx='7.33335'
        cy='4.66667'
        r='2.66667'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
