import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M7.942 11.758a10.529 10.529 0 01-2.198-3.175.625.625 0 01.138-.689l.683-.682c.559-.56.559-1.35.07-1.839l-.977-.977a1.666 1.666 0 00-2.357 0l-.543.542c-.617.618-.875 1.509-.708 2.392.411 2.178 1.676 4.562 3.717 6.603 2.041 2.04 4.425 3.305 6.603 3.717.883.167 1.774-.09 2.391-.708l.543-.543c.65-.65.65-1.706 0-2.356l-.978-.978a1.25 1.25 0 00-1.767 0l-.753.753a.624.624 0 01-.689.139 10.565 10.565 0 01-3.175-2.2zM11.3 2.7A.7.7 0 0112 2h5a.7.7 0 01.7.7v5a.7.7 0 11-1.4 0V3.4H12a.7.7 0 01-.7-.7z'
        fill={props.color || '#23262F'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M17.495 2.205a.7.7 0 010 .99l-5 5a.7.7 0 11-.99-.99l5-5a.7.7 0 01.99 0z'
        fill={props.color || '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
