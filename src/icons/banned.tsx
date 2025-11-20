import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? '20'}
      height={props.height ?? '20'}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <g clipPath='url(#clip0_9635_24730)'>
        <g filter='url(#filter0_i_9635_24730)'>
          <circle cx='10' cy='10' r='10' fill={props.bgColor ?? '#E92857'} />
        </g>
        <path
          d='M10.2345 5.51139C10.9164 6.19325 10.9164 7.29875 10.2345 7.98061C9.55266 8.66246 8.44715 8.66246 7.7653 7.98061C7.08344 7.29875 7.08344 6.19325 7.7653 5.51139C8.44715 4.82954 9.55266 4.82954 10.2345 5.51139'
          stroke={props.color ?? '#FCFCFD'}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M11.1815 10.3986C10.532 10.1391 9.77 9.99609 9 9.99609C6.976 9.99609 5 10.9796 5 12.4921V12.9921C5 13.2681 5.224 13.4921 5.5 13.4921H10.2065'
          stroke={props.color ?? '#FCFCFD'}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M12.5 15C11.1195 15 10 13.881 10 12.5C10 11.148 11.15 9.9985 12.502 10C13.882 10.001 15 11.12 15 12.5C15 13.8805 13.881 15 12.5 15'
          stroke={props.color ?? '#FCFCFD'}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M13.2049 11.7969L11.7949 13.2069'
          stroke={props.color ?? '#FCFCFD'}
          strokeWidth='0.75'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M13.2049 13.2069L11.7949 11.7969'
          stroke={props.color ?? '#FCFCFD'}
          strokeWidth='0.75'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <filter
          id='filter0_i_9635_24730'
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
          <feBlend mode='normal' in2='shape' result='effect1_innerShadow_9635_24730' />
        </filter>
        <clipPath id='clip0_9635_24730'>
          <rect width='20' height='20' fill='white' />
        </clipPath>
      </defs>
    </svg>
  )
}

export default SvgComponent
