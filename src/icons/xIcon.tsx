import * as React from 'react'
import { IIconProps } from 'types'

const XIconSvg = (props: IIconProps) => (
  <svg
    width={props.width || 15}
    height={props.height || 16}
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 15 16'
    {...props}
  >
    <path
      d='m4.832 5.582 4.833 4.833M9.665 5.582l-4.833 4.833'
      stroke={props.color || '#777E91'}
      strokeWidth={1.359}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default XIconSvg
