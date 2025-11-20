import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    viewBox='0 0 20 20'
    height={props.height || 20}
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      clipRule='evenodd'
      d='m15.738 10.445-4.963 4.963a2.083 2.083 0 0 0-.59 1.179l-.18 1.27a.417.417 0 0 0 .47.472l1.271-.181c.447-.064.86-.271 1.179-.59l4.963-4.963a1.52 1.52 0 0 0 0-2.15v0a1.52 1.52 0 0 0-2.15 0Z'
      stroke={props.color ?? '#777E91'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M7.5 8.33h5M7.5 11.667h1.667M7.499 17.5h-2.5a1.666 1.666 0 0 1-1.667-1.666V4.167A1.666 1.666 0 0 1 4.998 2.5h10a1.666 1.666 0 0 1 1.667 1.666V7.5M2.5 6.667h1.942M2.5 10.003h1.942M2.398 13.33H4.44'
      stroke={props.color ?? '#777E91'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default SvgComponent
