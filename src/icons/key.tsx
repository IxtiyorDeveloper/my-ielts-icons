import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        clipRule='evenodd'
        d='M7.848 14.477V13.3h1.474l1.25-1.25 1.727.733c.626.265 1.35.125 1.83-.356l2.453-2.453c.48-.48.62-1.205.355-1.83l-1.251-2.946a1.666 1.666 0 00-.883-.883l-2.946-1.252a1.666 1.666 0 00-1.83.356L7.574 5.871c-.48.48-.62 1.204-.355 1.83l.714 1.682-5.02 5.02v2.652h2.652L6.67 15.95v-1.473h1.178v0z'
        stroke={props.color || '#23262F'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M11.98 7.412a.361.361 0 10.002 0'
        stroke={props.color || '#23262F'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
