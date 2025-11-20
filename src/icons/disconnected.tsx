import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width ?? 18}
      height={props.height ?? 19}
      viewBox='0 0 18 19'
      fill='none'
      {...props}
    >
      <path
        d='M9 17A7.5 7.5 0 119 2a7.5 7.5 0 010 15zm.75-10.5a.75.75 0 10-1.5 0v3.75a.75.75 0 101.5 0V6.5zM9 11.75a.75.75 0 100 1.5.75.75 0 000-1.5z'
        fill={props.color ?? '#E92857'}
      />
    </svg>
  )
}

export default SvgComponent
