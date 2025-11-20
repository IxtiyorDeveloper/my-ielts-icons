import * as React from 'react'
import { IIconProps } from 'types'

const XMoreInfoIcon = (props: IIconProps) => (
  <svg
    width={props.width ?? 15}
    height={props.height ?? 16}
    viewBox='0 0 16 16'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M8.00064 5.33464C7.90864 5.33464 7.83397 5.4093 7.83464 5.5013C7.83464 5.5933 7.9093 5.66797 8.0013 5.66797C8.0933 5.66797 8.16797 5.5933 8.16797 5.5013C8.16797 5.4093 8.0933 5.33464 8.00064 5.33464'
      stroke={props.color ?? '#B1B5C4'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M8 14V14C4.686 14 2 11.314 2 8V8C2 4.686 4.686 2 8 2V2C11.314 2 14 4.686 14 8V8C14 11.314 11.314 14 8 14Z'
      stroke={props.color ?? '#B1B5C4'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M8.0013 8V11.3333'
      stroke={props.color ?? '#B1B5C4'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default XMoreInfoIcon
