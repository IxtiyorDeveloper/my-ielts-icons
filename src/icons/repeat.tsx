import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width ?? 20}
      height={props.height ?? 20}
      viewBox='0 0 20 20'
      fill='none'
      {...props}
    >
      <path
        d='M10.492 5.001l1.666-1.666-1.666-1.667M9.508 15l-1.666 1.667 1.666 1.666'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M14.728 5.309a6.637 6.637 0 011.939 4.69 6.667 6.667 0 01-8.551 6.393M5.212 14.638a6.643 6.643 0 01-1.879-4.635 6.667 6.667 0 018.551-6.393'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
