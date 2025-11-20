import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 18}
      height={props.height ?? 18}
      viewBox='0 0 18 18'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M3 5.25v-1.5A.75.75 0 013.75 3h10.5a.75.75 0 01.75.75v1.5'
        stroke={props.color ?? '#353945'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        clipRule='evenodd'
        d='M15 5.25H3a.75.75 0 00-.75.75v8.25a1.5 1.5 0 001.5 1.5h10.5a1.5 1.5 0 001.5-1.5V6a.75.75 0 00-.75-.75z'
        stroke={props.color ?? '#353945'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M12 8.25a3 3 0 11-6 0'
        stroke={props.color ?? '#353945'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
