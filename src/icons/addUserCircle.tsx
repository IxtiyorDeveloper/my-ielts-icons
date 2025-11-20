import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? '20'}
      height={props.height ?? '20'}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M17.7138 8.24012C18.5095 11.692 16.9228 15.2536 13.8243 16.9705C10.7257 18.6874 6.86469 18.1444 4.35982 15.6396C1.85494 13.1347 1.31201 9.27365 3.02893 6.1751C4.74585 3.07655 8.3074 1.48985 11.7593 2.28564'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M15.9367 5.38108V2.74219'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M14.618 4.0651H17.2569'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <circle
        cx='10'
        cy='7.91536'
        r='2.08333'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M6.25 13.332C6.58076 12.5732 7.32966 12.0824 8.15745 12.082H11.8425C12.6703 12.0824 13.4192 12.5732 13.75 13.332'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
