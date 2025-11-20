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
        fillRule='evenodd'
        clipRule='evenodd'
        d='M9.833 3.583a.75.75 0 01.53.22L14.53 7.97a.75.75 0 11-1.06 1.06l-2.887-2.886V16a.75.75 0 01-1.5 0V6.144L6.197 9.03a.75.75 0 01-1.06-1.06l4.166-4.167a.75.75 0 01.53-.22z'
        fill={props.color || '#353945'}
      />
    </svg>
  )
}

export default SvgComponent
