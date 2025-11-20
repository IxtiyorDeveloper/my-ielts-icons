import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const SvgComponent: FC<IIconProps> = (props) => (
  <svg width='21' height='20' viewBox='0 0 21 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
    <path
      d='M8.83268 13.3337L8.83268 6.66699M12.166 13.3337V6.66699M18.8327 10.0003C18.8327 14.6027 15.1017 18.3337 10.4993 18.3337C5.89698 18.3337 2.16602 14.6027 2.16602 10.0003C2.16602 5.39795 5.89698 1.66699 10.4993 1.66699C15.1017 1.66699 18.8327 5.39795 18.8327 10.0003Z'
      stroke={props.color ?? '#241A00'}
      strokeWidth='1.3'
      strokeLinecap='round'
    />
  </svg>
)
export default SvgComponent
