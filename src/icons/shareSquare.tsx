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
      <path
        d='M6.667 1.996H3.333C2.597 1.996 2 2.593 2 3.33v9.334c0 .736.597 1.333 1.333 1.333h9.334c.736 0 1.333-.597 1.333-1.333V9.329'
        stroke={props.color ?? '#777E91'}
        strokeWidth={1.2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        clipRule='evenodd'
        d='M10.667 6.527c-2.162 0-4 1.112-4.706 2.668v-.394c0-2.832 2.08-5.141 4.706-5.314V1.332l4 3.667-4 3.666V6.527z'
        stroke={props.color ?? '#777E91'}
        strokeWidth={1.2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
