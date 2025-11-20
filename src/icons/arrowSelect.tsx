import * as React from 'react'
import { IIconProps } from 'types'

const ArrowSelectSvg = (props: IIconProps) => (
  <svg width={props.width ?? 18} height={props.height ?? 18} fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
    <path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M11.25 11.835a.5.5 0 0 1-.804.397L6.314 9.072a.5.5 0 0 1 0-.794l4.132-3.162a.5.5 0 0 1 .804.397v6.324Z'
      fill='#777E91'
    />
  </svg>
)

export default ArrowSelectSvg
