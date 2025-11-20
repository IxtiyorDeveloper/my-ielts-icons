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
        fillRule='evenodd'
        clipRule='evenodd'
        d='M5.878 12.377a.499.499 0 01.707 0L8 13.792l1.415-1.415a.5.5 0 01.708.708l-1.77 1.768a.5.5 0 01-.706 0l-1.77-1.768a.5.5 0 010-.708z'
        fill={props.color ?? '#777E91'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M8 9.5a.5.5 0 01.5.5v4.5a.5.5 0 11-1 0V10a.5.5 0 01.5-.5zm-.354-8.354a.5.5 0 01.707 0l1.77 1.769a.5.5 0 01-.708.707L8 2.207 6.585 3.622a.5.5 0 11-.708-.707l1.77-1.769z'
        fill={props.color ?? '#777E91'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M8 1a.5.5 0 01.5.5V6a.5.5 0 11-1 0V1.5A.5.5 0 018 1zM3.622 5.878a.5.5 0 010 .707L2.207 8l1.415 1.415a.5.5 0 11-.707.708l-1.769-1.77a.5.5 0 010-.707l1.769-1.768a.5.5 0 01.707 0z'
        fill={props.color ?? '#777E91'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M1 8a.5.5 0 01.5-.5H6a.5.5 0 110 1H1.5A.5.5 0 011 8zm11.377-2.123a.5.5 0 01.708 0l1.768 1.77a.5.5 0 010 .706l-1.768 1.77a.501.501 0 01-.708-.708L13.793 8l-1.415-1.415a.499.499 0 010-.708z'
        fill={props.color ?? '#777E91'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M9.5 8a.5.5 0 01.5-.5h4.5a.5.5 0 010 1H10a.5.5 0 01-.5-.5z'
        fill={props.color ?? '#777E91'}
      />
    </svg>
  )
}

export default SvgComponent
