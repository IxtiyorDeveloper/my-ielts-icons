import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width ?? 20}
      height={props.height ?? 20}
      viewBox='0 0 20 20'
      fill='none'
      {...props}
    >
      <path
        clipRule='evenodd'
        d='M6.102 14.735a.923.923 0 010-1.306l7.327-7.326a.923.923 0 011.306 0l.83.83c.361.361.361.946 0 1.307L8.24 15.566a.924.924 0 01-1.306 0l-.83-.831z'
        stroke={props.color ?? '#FCD9D3'}
        strokeWidth={1.25}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M4.165 3.33h1.667M4.998 2.496v1.667M5.832 7.499h1.667M6.666 6.664v1.667M14.701 12.918l2.433 2.432a1.261 1.261 0 010 1.784v0a1.261 1.261 0 01-1.784 0L12.918 14.7M14.702 12.92l-1.01-2.807M10.112 13.695l2.806 1.01M12.918 14.701l1.784-1.783M9.166 2.496l1.668 1.667M4.581 10.416L2.497 8.332'
        stroke={props.color ?? '#FCD9D3'}
        strokeWidth={1.25}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
