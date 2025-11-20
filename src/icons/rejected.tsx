import * as React from 'react'
import { IIconProps } from '../types'

const SvgComponent = (props: IIconProps) => (
  <svg xmlns='http://www.w3.org/2000/svg' width={props.width ?? 24} height={props.height ?? 24} fill='none' {...props}>
    <g filter='url(#a)'>
      <path
        fill={props.color ?? '#777E91'}
        fillRule='evenodd'
        d='M4 6.8c0-1.68 0-2.52.327-3.162a3 3 0 0 1 1.311-1.311C6.28 2 7.12 2 8.8 2h3.4c.28 0 .42 0 .527.054a.5.5 0 0 1 .218.219C13 2.38 13 2.52 13 2.8V5a4 4 0 0 0 4 4h2.2c.28 0 .42 0 .527.055a.5.5 0 0 1 .218.218C20 9.38 20 9.52 20 9.8v7.4c0 1.68 0 2.52-.327 3.162a3 3 0 0 1-1.311 1.311C17.72 22 16.88 22 15.2 22H8.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C4 19.72 4 18.88 4 17.2V6.8Zm5.293 4.493a1 1 0 0 1 1.414 0L12 12.586l1.293-1.293a1 1 0 0 1 1.414 1.414L13.414 14l1.293 1.293a1 1 0 0 1-1.414 1.414L12 15.414l-1.293 1.293a1 1 0 0 1-1.414-1.414L10.586 14l-1.293-1.293a1 1 0 0 1 0-1.414Z'
        clipRule='evenodd'
      />
    </g>
    <path
      fill={props.secondColor ?? '#353945'}
      d='M15 2.707a.707.707 0 0 1 1.207-.5l3.586 3.586a.707.707 0 0 1-.5 1.207H17a2 2 0 0 1-2-2V2.707Z'
    />
    <defs>
      <filter id='a' width={16} height={20} x={4} y={2} colorInterpolationFilters='sRGB' filterUnits='userSpaceOnUse'>
        <feFlood floodOpacity={0} result='BackgroundImageFix' />
        <feBlend in='SourceGraphic' in2='BackgroundImageFix' result='shape' />
        <feColorMatrix in='SourceAlpha' result='hardAlpha' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' />
        <feOffset />
        <feGaussianBlur stdDeviation={0.5} />
        <feComposite in2='hardAlpha' k2={-1} k3={1} operator='arithmetic' />
        <feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0' />
        <feBlend in2='shape' result='effect1_innerShadow_387_8305' />
      </filter>
    </defs>
  </svg>
)
export default SvgComponent
