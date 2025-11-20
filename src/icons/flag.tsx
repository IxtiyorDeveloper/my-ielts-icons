import * as React from 'react'
import { IIconProps } from '../types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        d='M15.596 9.702l-1.2-2.4 1.223-3.055A.665.665 0 0015 3.333H5.667A.667.667 0 005 4v12a.667.667 0 101.333 0v-5.333H15a.668.668 0 00.596-.965z'
        fill={props.color ?? '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
