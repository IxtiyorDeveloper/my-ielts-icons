import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const FilledEyeSvg: FC<IIconProps> = (props) => (
  <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
    <mask
      id='a'
      style={{
        maskType: 'alpha',
      }}
      maskUnits='userSpaceOnUse'
      x={1}
      y={1}
      width={18}
      height={18}
    >
      <path fill={props.bgColor || '#D9D9D9'} d='M1.66669 1.66666H18.333389999999998V18.33336H1.66669z' />
    </mask>
    <g mask='url(#a)'>
      <path
        d='M10 13c.852 0 1.577-.292 2.173-.875A2.86 2.86 0 0013.068 10a2.86 2.86 0 00-.895-2.125C11.577 7.292 10.853 7 10 7c-.852 0-1.577.292-2.173.875A2.86 2.86 0 006.932 10c0 .833.298 1.542.895 2.125.596.583 1.32.875 2.173.875zm0-1.2c-.511 0-.946-.175-1.304-.525A1.717 1.717 0 018.159 10c0-.5.179-.925.537-1.275.358-.35.793-.525 1.304-.525s.946.175 1.304.525c.358.35.537.775.537 1.275 0 .5-.18.925-.537 1.275-.358.35-.793.525-1.304.525zm0 3.2a8.02 8.02 0 01-4.534-1.358A7.755 7.755 0 012.5 10a7.755 7.755 0 012.966-3.642A8.02 8.02 0 0110 5c1.659 0 3.17.453 4.534 1.358A7.755 7.755 0 0117.5 10a7.756 7.756 0 01-2.966 3.642A8.021 8.021 0 0110 15z'
        fill={props.color || '#23262F'}
      />
    </g>
  </svg>
)

export default FilledEyeSvg
