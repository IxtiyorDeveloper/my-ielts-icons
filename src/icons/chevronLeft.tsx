import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={props.width ?? 10}
    height={props.height ?? 16}
    viewBox='0 0 10 16'
    fill='none'
    {...props}
  >
    <path
      fill={props.color || '#B1B5C4'}
      d='M1.236 7.293a1 1 0 0 0 0 1.414L7.6 15.071a1 1 0 0 0 1.414-1.414L3.357 8l5.657-5.657A1 1 0 1 0 7.6.93L1.236 7.293ZM1.943 9H2V7h-.057v2Z'
    />
  </svg>
)
export default SvgComponent
