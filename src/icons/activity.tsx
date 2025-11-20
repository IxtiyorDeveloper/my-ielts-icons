import * as React from 'react'
import { IIconProps } from 'types'

function ActivitySvg(props: IIconProps) {
  return (
    <svg
      width={props.width || 20}
      height={props.height || 20}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M11.196 2.555a7.496 7.496 0 11-8.637 8.637M2.555 8.694c.078-.465.2-.92.364-1.362M5.163 4.164c-.364.3-.698.635-.999 1M8.694 2.554c-.465.079-.92.2-1.362.365'
        stroke={props.color || '#777E91'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M6.668 10.415h3.75V5.832'
        stroke={props.color || '#777E91'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default ActivitySvg
