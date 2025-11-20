import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M13.333 15a.833.833 0 010-1.667h2.155L10.833 8.68l-2.155 2.154c-.65.651-1.706.651-2.357 0l-4.41-4.41a.833.833 0 011.178-1.179L7.5 9.654 9.655 7.5c.65-.65 1.706-.65 2.357 0l4.655 4.655V10a.833.833 0 011.666 0v4.167c0 .46-.373.833-.833.833h-4.167z'
        fill={props.color || '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
