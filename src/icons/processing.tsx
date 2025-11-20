import * as React from 'react'
import { IIconProps } from 'types'

function ProcessSvg(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width || 24}
      height={props.height || 24}
      fill='none'
      viewBox='0 0 24 24'
      {...props}
    >
      <path
        stroke={props.color || '#fff'}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.5}
        d='M21.004 12h-3.001'
      />
      <path
        stroke={props.color || '#fff'}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.5}
        d='M2.996 12h3.001'
        opacity={0.3}
      />
      <path
        stroke={props.color || '#fff'}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.5}
        d='M12 2.997v3M12 21.004v-3.002M18.367 18.367l-2.122-2.122'
      />
      <path
        stroke={props.color || '#fff'}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.5}
        d='m5.634 5.633 2.122 2.122'
        opacity={0.3}
      />
      <path
        stroke={props.color || '#fff'}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.5}
        d='m16.245 7.755 2.122-2.122'
      />
      <path
        stroke={props.color || '#fff'}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.5}
        d='m7.756 16.245-2.122 2.122'
        opacity={0.3}
      />
    </svg>
  )
}

export default ProcessSvg
