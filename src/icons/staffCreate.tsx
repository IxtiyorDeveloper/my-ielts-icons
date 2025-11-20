import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const StaffCreateSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={props.width || 16}
    height={props.height || 16}
    fill='none'
    viewBox='0 0 16 16'
    {...props}
  >
    <circle
      cx={11.167}
      cy={11.833}
      r={2.833}
      stroke={props.color || '#44B26B'}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      stroke={props.color || '#44B26B'}
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M12 11.833h-1.666M11.167 11v1.667'
    />
    <path
      stroke={props.color || '#44B26B'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='M6.667 10h-2A2.667 2.667 0 0 0 2 12.667v.666'
    />
    <circle
      cx={7.333}
      cy={4.667}
      r={2.667}
      stroke={props.color || '#44B26B'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
    />
  </svg>
)

export default StaffCreateSvg
