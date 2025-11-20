import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width ?? 22}
      height={props.height ?? 22}
      viewBox='0 0 22 22'
      fill='none'
      {...props}
    >
      <path
        d='M18.084 2H6.222A2.224 2.224 0 004 4.222v13.556C4 19.003 4.997 20 6.222 20h11.862a.527.527 0 00.527-.527V2.527A.527.527 0 0018.084 2zM5.054 4.222c0-.644.524-1.167 1.168-1.167h11.334v12.501H6.222c-.413 0-.817.115-1.167.333V4.222zm1.168 14.723a1.168 1.168 0 01-1.167-1.167c0-.643.523-1.167 1.167-1.167h11.334v2.334H6.222z'
        fill={props.color ?? '#353945'}
        stroke={props.color ?? '#353945'}
        strokeWidth={0.5}
      />
      <path
        d='M14.695 5.387H7.916a.527.527 0 000 1.054h6.779a.527.527 0 000-1.054z'
        fill={props.color ?? '#353945'}
        stroke={props.color ?? '#353945'}
        strokeWidth={0.5}
      />
    </svg>
  )
}

export default SvgComponent
