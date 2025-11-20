import * as React from 'react'
import { IIconProps } from '../types'

const RestoreCategorySvg = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 51}
    height={props.height || 52}
    fill="none"
    viewBox="0 0 51 52"
    {...props}
  >
    <path
      stroke={props.color || '#777E91'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3.75}
      d="M23.452 28.947h-7.295v-7.295"
    />
    <path
      stroke={props.color || '#777E91'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3.75}
      d="m16.157 28.948 7.369-7.37a6.253 6.253 0 0 1 8.842 0v0a6.253 6.253 0 0 1 0 8.843l-1.473 1.474"
    />
    <path
      stroke={props.color || '#777E91'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3.75}
      d="M43.758 17.663v16.674c0 5.755-4.666 10.42-10.421 10.42H16.663c-5.755 0-10.42-4.665-10.42-10.42V17.663c0-5.755 4.665-10.42 10.42-10.42h16.674c5.755 0 10.42 4.665 10.42 10.42Z"
      clipRule="evenodd"
    />
  </svg>
)
export default RestoreCategorySvg
