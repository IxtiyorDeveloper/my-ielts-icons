import * as React from 'react'
import { IIconProps } from '../types'

const SvgComponent = (props: IIconProps) => (
  <svg xmlns='http://www.w3.org/2000/svg' width={props.width ?? 24} height={props.height ?? 24} fill='none' {...props}>
    <g fill={props.color ?? '#777E91'} filter='url(#a)'>
      <path d='M9 14V4h.758c.407 0 .766 0 1.114.083a3 3 0 0 1 .867.36c.306.186.56.44.846.728l.83.83h4.424c.527 0 .982 0 1.356.03.395.032.789.103 1.167.296a3 3 0 0 1 1.311 1.311c.193.379.264.772.296 1.167.031.375.031.83.031 1.357V14H9ZM6.161 4H7v10H2V8.162c0-.527 0-.981.03-1.356.033-.395.104-.788.297-1.167a3 3 0 0 1 1.311-1.31c.378-.194.772-.265 1.167-.297C5.18 4 5.635 4 6.161 4ZM9 16h13c0 .46-.003.86-.03 1.195-.033.395-.104.789-.297 1.167a3 3 0 0 1-1.311 1.311c-.378.193-.772.264-1.167.297-.375.03-.83.03-1.356.03H9v-4ZM2 16c0 .46.003.86.03 1.195.033.395.104.789.297 1.167a3 3 0 0 0 1.311 1.311c.378.193.772.264 1.167.297.374.03.83.03 1.356.03H7v-4H2Z' />
    </g>
    <defs>
      <filter id='a' width={20} height={16} x={2} y={4} colorInterpolationFilters='sRGB' filterUnits='userSpaceOnUse'>
        <feFlood floodOpacity={0} result='BackgroundImageFix' />
        <feBlend in='SourceGraphic' in2='BackgroundImageFix' result='shape' />
        <feColorMatrix in='SourceAlpha' result='hardAlpha' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' />
        <feOffset />
        <feGaussianBlur stdDeviation={0.5} />
        <feComposite in2='hardAlpha' k2={-1} k3={1} operator='arithmetic' />
        <feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0' />
        <feBlend in2='shape' result='effect1_innerShadow_387_8296' />
      </filter>
    </defs>
  </svg>
)
export default SvgComponent
