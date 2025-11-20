import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width ?? '20'}
      height={props.height ?? '20'}
      viewBox='0 0 20 20'
      fill='none'
    >
      <g filter='url(#filter0_i_10431_284156)'>
        <circle cx='10' cy='10' r='10' fill={props.bgColor ?? '#E92857'} />
      </g>
      <path
        d='M13.25 11H6.75C6.33579 11 6 10.6642 6 10.25V6.5C6 5.94772 6.44772 5.5 7 5.5H9.5'
        stroke={props.color ?? '#FCFCFD'}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M13.0518 11C13.466 11 13.8018 10.6642 13.8018 10.25V9'
        stroke={props.color ?? '#FCFCFD'}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M13.4999 14.5H6.50085C6.18711 14.5 5.89156 14.3527 5.70262 14.1023C5.51368 13.8518 5.45327 13.5272 5.53944 13.2255L6.0716 11.3627C6.13292 11.148 6.32913 11 6.55238 11H13.4484C13.6716 11 13.8678 11.148 13.9291 11.3627L14.4613 13.2255C14.5475 13.5272 14.4871 13.8518 14.2981 14.1023C14.1092 14.3527 13.8136 14.5 13.4999 14.5Z'
        stroke={props.color ?? '#FCFCFD'}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M9 13H11'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='0.75'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M13.5 7.5L11.5 5.5'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='0.75'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M13.5 5.5L11.5 7.5'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='0.75'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <defs>
        <filter
          id='filter0_i_10431_284156'
          x='0'
          y='0'
          width='20'
          height='22'
          filterUnits='userSpaceOnUse'
          colorInterpolationFilters='sRGB'
        >
          <feFlood floodOpacity='0' result='BackgroundImageFix' />
          <feBlend mode='normal' in='SourceGraphic' in2='BackgroundImageFix' result='shape' />
          <feColorMatrix
            in='SourceAlpha'
            type='matrix'
            values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
            result='hardAlpha'
          />
          <feOffset dy='2' />
          <feGaussianBlur stdDeviation='3' />
          <feComposite in2='hardAlpha' operator='arithmetic' k2='-1' k3='1' />
          <feColorMatrix type='matrix' values='0 0 0 0 0.972549 0 0 0 0 0.486275 0 0 0 0 0.517647 0 0 0 1 0' />
          <feBlend mode='normal' in2='shape' result='effect1_innerShadow_10431_284156' />
        </filter>
      </defs>
    </svg>
  )
}

export default SvgComponent
