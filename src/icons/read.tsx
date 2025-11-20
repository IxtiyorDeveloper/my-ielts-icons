import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width || 12}
      height={props.height || 12}
      viewBox='0 0 12 12'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M9.238 3.022a.522.522 0 00-.737 0L3.652 7.87.891 5.11a.522.522 0 10-.738.738l3.13 3.13a.52.52 0 00.738 0L9.238 3.76a.522.522 0 000-.738zm1.871 0L5.892 8.239a.522.522 0 10.738.738l5.217-5.217a.521.521 0 10-.738-.738z'
        fill={props.color || '#6084FF'}
      />
    </svg>
  )
}

export default SvgComponent
