import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 133}
      height={props.height ?? 135}
      viewBox='0 0 133 135'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <circle cx={86.5} cy={112.5} r={86.5} fill={props.color ?? '#44B26B'} />
      <circle opacity={0.56} cx={126.5} cy={43.5} r={43.5} fill={props.color ?? '#44B26B'} />
    </svg>
  )
}

export default SvgComponent
