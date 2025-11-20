import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width || 20}
      height={props.height || 20}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <g clipPath='url(#clip0_326_2071)'>
        <path
          d='M3 2.8A1.8 1.8 0 014.8 1h5.85l5.85 5.85V17.2a1.8 1.8 0 01-1.8 1.8H4.8A1.8 1.8 0 013 17.2V2.8z'
          fill={props.color || '#6084FF'}
        />
        <path
          d='M12 6.85h4.5L10.65 1v4.5c0 .746.604 1.35 1.35 1.35z'
          fill={props.bgColor || '#fff'}
          fillOpacity={0.5}
        />
      </g>
      <defs>
        <clipPath id='clip0_326_2071'>
          <path fill={props.bgColor || '#fff'} transform='translate(3 1)' d='M0 0H13.5V18H0z' />
        </clipPath>
      </defs>
    </svg>
  )
}

export default SvgComponent
