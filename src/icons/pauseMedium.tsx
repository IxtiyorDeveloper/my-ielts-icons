import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? '20'}
    height={props.height ?? '21'}
    viewBox='0 0 20 20'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M5.83329 5C4.91282 5 4.16663 5.63959 4.16663 6.42857V13.5714C4.16663 14.3604 4.91282 15 5.83329 15H7.49996C8.42043 15 9.16663 14.3604 9.16663 13.5714V6.42857C9.16663 5.63959 8.42043 5 7.49996 5H5.83329Z'
      fill={props.color ?? '#090A0A'}
    />
    <path
      d='M12.5 5C11.5795 5 10.8333 5.63959 10.8333 6.42857V13.5714C10.8333 14.3604 11.5795 15 12.5 15H14.1666C15.0871 15 15.8333 14.3604 15.8333 13.5714V6.42857C15.8333 5.63959 15.0871 5 14.1666 5H12.5Z'
      fill={props.color ?? '#090A0A'}
    />
  </svg>
)
export default SvgComponent
