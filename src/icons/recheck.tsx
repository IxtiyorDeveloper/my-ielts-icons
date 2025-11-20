import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props?.width || 18}
      height={props?.height || 18}
      viewBox='0 0 18 18'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M9.675 2.999A.675.675 0 019 3.674a5.328 5.328 0 102.548.648.675.675 0 11.646-1.186A6.678 6.678 0 119 2.324c.373 0 .675.302.675.675z'
        fill={props.color || '#fff'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M11.194 3.382c0-.373.302-.675.675-.675h2.652a.675.675 0 110 1.35h-1.977v1.978a.675.675 0 11-1.35 0V3.382z'
        fill={props.color || '#fff'}
      />
    </svg>
  )
}

export default SvgComponent
