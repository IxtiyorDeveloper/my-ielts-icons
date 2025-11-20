import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const CircleQuestionMarkSvg: FC<IIconProps> = (props) => (
  <svg width='20' height='20' viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
    <g clipPath='url(#clip0_17339_280000)'>
      <path
        d='M7.49935 7.49935L7.77877 6.66108C8.36509 4.90211 10.6857 4.52554 11.7981 6.00883C12.4498 6.87771 12.4043 8.08414 11.6891 8.90151L10.9231 9.77694C10.3276 10.4575 9.99935 11.3312 9.99935 12.2355V12.4993M18.3327 9.99935C18.3327 14.6017 14.6017 18.3327 9.99935 18.3327C5.39698 18.3327 1.66602 14.6017 1.66602 9.99935C1.66602 5.39698 5.39698 1.66602 9.99935 1.66602C14.6017 1.66602 18.3327 5.39698 18.3327 9.99935Z'
        stroke={props.color ?? '#777E91'}
        strokeWidth='1.5'
        strokeLinecap='round'
      />
      <path
        d='M10.8327 14.9993C10.8327 15.4596 10.4596 15.8327 9.99935 15.8327C9.53911 15.8327 9.16602 15.4596 9.16602 14.9993C9.16602 14.5391 9.53911 14.166 9.99935 14.166C10.4596 14.166 10.8327 14.5391 10.8327 14.9993Z'
        fill={props.color ?? '#777E91'}
      />
    </g>
    <defs>
      <clipPath id='clip0_17339_280000'>
        <rect width='20' height='20' fill='white' />
      </clipPath>
    </defs>
  </svg>
)

export default CircleQuestionMarkSvg
