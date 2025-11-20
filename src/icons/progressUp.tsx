import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M13.333 5a.833.833 0 000 1.667h2.155l-4.655 4.655-2.155-2.155a1.667 1.667 0 00-2.357 0l-4.41 4.41a.833.833 0 001.178 1.179l4.411-4.41L9.655 12.5c.65.65 1.706.65 2.357 0l4.655-4.655V10a.833.833 0 001.666 0V5.833A.833.833 0 0017.5 5h-4.167z'
        fill={props.color || '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
