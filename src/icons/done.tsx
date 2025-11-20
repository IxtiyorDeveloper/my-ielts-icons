import * as React from 'react'
import { IIconProps } from '../types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        d='M15.825 4.997a.849.849 0 00-.598.23L8 12.312c-.214.211-.458.249-.627 0L4.876 8.63a.862.862 0 00-1.17-.23.83.83 0 00-.234 1.15L6 13c1 1.5 1.5 2 3.5 0l6.924-6.595a.833.833 0 000-1.177.85.85 0 00-.599-.23z'
        fill={props.color ?? '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
