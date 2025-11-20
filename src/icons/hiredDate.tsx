import * as React from 'react'
import { IIconProps } from '../types'

const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={props.width || 12}
    height={props.height || 13}
    fill='none'
    viewBox='0 0 12 13'
    {...props}
  >
    <path
      stroke={props.color || '#B1B5C4'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={0.857}
      d='M3.75 2v1.5M8.251 2v1.5M5.5 11.007H3a1.5 1.5 0 0 1-1.501-1.5V4.255a1.5 1.5 0 0 1 1.5-1.501h6.003a1.5 1.5 0 0 1 1.5 1.5v.75M5.75 8.504h-.5'
    />
    <path
      stroke={props.color || '#B1B5C4'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={0.857}
      d='M3.75 8.441a.063.063 0 1 0 0 .126.063.063 0 0 0 0-.126M6.5 6.504H5.25M3.75 6.441a.063.063 0 1 0 0 .126.063.063 0 0 0 0-.126'
    />
    <path
      stroke={props.color || '#B1B5C4'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={0.857}
      d='M7.501 10.754v-.203a1.05 1.05 0 0 1 1.047-1.047h1.407a1.05 1.05 0 0 1 1.047 1.047v.203a.25.25 0 0 1-.25.25h-3a.25.25 0 0 1-.251-.25Z'
      clipRule='evenodd'
    />
    <circle
      cx={9.251}
      cy={7.379}
      r={1}
      stroke={props.color || '#B1B5C4'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={0.857}
    />
  </svg>
)
export default SvgComponent
