import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 28}
      height={props.height ?? 28}
      viewBox='0 0 28 28'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M7.75 7.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM14.25 7.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM20.75 7.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM7.75 13a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM14.25 13a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM20.75 13a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM7.75 18.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM14.25 18.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM14.25 24a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM20.75 18.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5z'
        fill={props.color ?? '#fff'}
      />
    </svg>
  )
}

export default SvgComponent
