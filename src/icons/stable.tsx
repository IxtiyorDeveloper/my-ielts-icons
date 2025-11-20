import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 15}
      height={props.height ?? 15}
      viewBox='0 0 15 15'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M10.84 3.768a.81.81 0 00-.03 1.149l.487.513H1.812a.813.813 0 000 1.625h9.485l-.487.513a.812.812 0 001.18 1.118l1.787-1.885a.812.812 0 000-1.118l-1.788-1.885a.812.812 0 00-1.149-.03zM8.79 10.584a.813.813 0 01-.813.813H1.813a.813.813 0 010-1.626h6.163c.449 0 .813.364.813.813z'
        fill={props.color ?? '#6084FF'}
      />
    </svg>
  )
}

export default SvgComponent
