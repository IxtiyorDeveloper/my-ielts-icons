import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 25}
      height={props.height ?? 24}
      viewBox='0 0 25 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M12.67 13.115v-3.74M12.67 16.125a.25.25 0 10.002.5.25.25 0 00-.002-.5'
        stroke={props.color ?? '#FA791D'}
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        clipRule='evenodd'
        d='M14.692 4.147l7.659 13.404c.89 1.558-.235 3.497-2.03 3.497H5.005c-1.795 0-2.92-1.939-2.03-3.497l7.66-13.404c.897-1.571 3.16-1.571 4.058 0z'
        stroke={props.color ?? '#FA791D'}
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
