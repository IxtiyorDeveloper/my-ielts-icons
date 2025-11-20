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
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M4.001 3.008a1 1 0 011 1v13a2 2 0 002 2h13a1 1 0 110 2h-13a4 4 0 01-4-4v-13a1 1 0 011-1z'
        fill={props.color ?? '#44B26B'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M18.707 3.3a1 1 0 00-1.414 0l-2 2a1 1 0 001.414 1.415L17 6.422v2.586a6 6 0 01-6 6H8a1 1 0 100 2h3a8 8 0 008-8V6.422l.293.293A1 1 0 1020.707 5.3l-2-2z'
        fill={props.color ?? '#44B26B'}
      />
    </svg>
  )
}

export default SvgComponent
