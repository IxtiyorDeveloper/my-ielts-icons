import * as React from 'react'
import { IIconProps } from 'types'

const ActivateUserSvg = (props: IIconProps) => (
  <svg
    width={props.width ?? '20'}
    height={props.height ?? '20'}
    viewBox='0 0 20 20'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M3.33203 10.8316C3.33203 14.515 6.31804 17.501 10.0015 17.501C13.6849 17.501 16.6709 14.515 16.6709 10.8316C16.6709 7.14812 13.6849 4.16211 10.0015 4.16211H4.16571'
      stroke={props.color ?? 'black'}
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M6.6651 1.66211L4.16406 4.16315'
      stroke={props.color ?? 'black'}
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M6.6651 6.66315L4.16406 4.16211'
      stroke={props.color ?? 'black'}
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M10.1502 7.68359C11.1544 7.68359 11.9684 8.49762 11.9684 9.50178C11.9684 10.5059 11.1544 11.32 10.1502 11.32C9.14606 11.32 8.33203 10.5059 8.33203 9.50178C8.33203 8.49762 9.14606 7.68359 10.1502 7.68359'
      stroke={props.color ?? 'black'}
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M13.3335 14.164C13.2366 13.9201 13.0862 13.701 12.8933 13.5229V13.5229C12.5684 13.2209 12.1414 13.053 11.6978 13.0527H8.30058C7.85678 13.053 7.42947 13.221 7.10425 13.5229V13.5229C6.91187 13.7014 6.76152 13.9204 6.66406 14.164'
      stroke={props.color ?? 'black'}
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default ActivateUserSvg
