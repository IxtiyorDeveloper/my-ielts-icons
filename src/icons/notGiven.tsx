import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 35}
      height={props.height ?? 38}
      viewBox='0 0 35 38'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M25.538 0H4.45A3.955 3.955 0 00.5 3.95v24.1A3.954 3.954 0 004.45 32h21.087c.518 0 .938-.42.938-.938V.938A.937.937 0 0025.537 0zM2.375 3.95c0-1.144.931-2.075 2.075-2.075H24.6V24.1H4.45c-.733 0-1.452.204-2.075.59V3.95zM4.45 30.125a2.077 2.077 0 01-2.075-2.075c0-1.144.93-2.075 2.075-2.075H24.6v4.15H4.45z'
        fill={props.color ?? '#E6E8EC'}
      />
      <path d='M19.513 6.027H7.463a.938.938 0 000 1.875h12.05a.937.937 0 100-1.875z' fill={props.color ?? '#E6E8EC'} />
      <path transform='rotate(-45 38.685 -1.21)' fill={props.bgColor ?? '#fff'} d='M0 0H16V16H0z' />
      <path
        d='M27.035 23.465l-7.071 7.07M19.964 23.464l7.071 7.071'
        stroke={props.color ?? '#E6E8EC'}
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
