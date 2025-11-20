import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width || 24}
      height={props.height || 24}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M9.38 16.848l-6.852-4.92a1.08 1.08 0 010-1.857L9.38 5.148A1.074 1.074 0 0111 6.077v1.921c2.25 0 9 0 10.5 12-3.75-6.75-10.5-6-10.5-6v1.922c0 .84-.91 1.347-1.619.93v-.002z'
        fill={props.color || '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
