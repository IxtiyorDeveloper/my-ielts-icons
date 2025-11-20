import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width ?? 143}
      height={props.height ?? 76}
      viewBox='0 0 143 76'
      fill='none'
      {...props}
    >
      <g opacity={0.4}>
        <rect
          opacity={0.4}
          x={101.615}
          y={13}
          width={158}
          height={158}
          rx={7}
          transform='rotate(75 101.615 13)'
          fill='url(#paint0_linear_13187_329169)'
        />
        <rect
          x={80.6172}
          width={158}
          height={158}
          rx={7}
          transform='rotate(75 80.617 0)'
          fill='url(#paint1_linear_13187_329169)'
        />
      </g>
      <defs>
        <linearGradient
          id='paint0_linear_13187_329169'
          x1={98.7171}
          y1={12.2235}
          x2={266.457}
          y2={174.382}
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor={props.color ?? '#fff'} stopOpacity={0.32} />
          <stop offset={1} stopColor={props.color ?? '#fff'} />
        </linearGradient>
        <linearGradient
          id='paint1_linear_13187_329169'
          x1={77.719}
          y1={-0.776548}
          x2={245.459}
          y2={161.382}
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor={props.bgColor ?? '#33B3CF'} />
          <stop offset={1} stopColor={props.color ?? '#fff'} />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default SvgComponent
