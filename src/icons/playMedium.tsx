import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? '20'}
    height={props.height ?? '21'}
    viewBox='0 0 20 21'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M15.0223 9.06569C16.1036 9.71235 16.1036 11.289 15.0223 11.9356L6.66943 16.9309C5.56496 17.5914 4.16663 16.7897 4.16663 15.4959L4.16663 5.50538C4.16663 4.21163 5.56496 3.40991 6.66943 4.07042L15.0223 9.06569Z'
      fill={props.color ?? '#090A0A'}
    />
  </svg>
)
export default SvgComponent
