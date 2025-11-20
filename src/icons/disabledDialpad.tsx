import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 28}
      height={props.height ?? 30}
      viewBox='0 0 28 30'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <g filter='url(#filter0_dd_19167_287436)'>
        <path
          d='M7.75 9.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM14.25 9.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM20.75 9.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM7.75 15a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM14.25 15a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM20.75 15a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM7.75 20.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM14.25 20.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM14.25 26a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM20.75 20.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5z'
          fill={props.color ?? '#fff'}
        />
        <path d='M6 6l17 17' stroke={props.color ?? '#fff'} strokeWidth={2} strokeLinecap='round' />
      </g>
      <defs>
        <filter
          id='filter0_dd_19167_287436'
          x={-2.57143}
          y={-2.28571}
          width={33.1429}
          height={34}
          filterUnits='userSpaceOnUse'
          colorInterpolationFilters='sRGB'
        >
          <feFlood floodOpacity={0} result='BackgroundImageFix' />
          <feColorMatrix in='SourceAlpha' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' result='hardAlpha' />
          <feOffset dy={0.857143} />
          <feGaussianBlur stdDeviation={0.428571} />
          <feComposite in2='hardAlpha' operator='out' />
          <feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.16 0' />
          <feBlend in2='BackgroundImageFix' result='effect1_dropShadow_19167_287436' />
          <feColorMatrix in='SourceAlpha' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' result='hardAlpha' />
          <feOffset dy={-1.71429} />
          <feGaussianBlur stdDeviation={1.28571} />
          <feComposite in2='hardAlpha' operator='out' />
          <feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0' />
          <feBlend in2='effect1_dropShadow_19167_287436' result='effect2_dropShadow_19167_287436' />
          <feBlend in='SourceGraphic' in2='effect2_dropShadow_19167_287436' result='shape' />
        </filter>
      </defs>
    </svg>
  )
}

export default SvgComponent
