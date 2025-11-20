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
      <path
        d='M10.833 13.333h3.333M5.833 13.105l.766.69 1.542-1.389M10.833 9.167h3.333M5.833 8.939l.766.69L8.14 8.24'
        stroke={props.color || '#fff'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        clipRule='evenodd'
        d='M15.833 3.334H4.167c-.921 0-1.667.746-1.667 1.667v10.833c0 .92.746 1.667 1.667 1.667h11.666c.921 0 1.667-.746 1.667-1.667V5.001c0-.921-.746-1.667-1.667-1.667z'
        stroke={props.color || '#fff'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M13.334 2.5V5M10 2.5V5M6.667 2.5V5'
        stroke={props.color || '#fff'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
