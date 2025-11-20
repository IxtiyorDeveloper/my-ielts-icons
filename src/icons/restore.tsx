import * as React from 'react'
import { IIconProps } from '../types'

const RestoreSvg = (props: IIconProps) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={props.width || 14}
    height={props.height || 14}
    fill='none'
    viewBox='0 0 14 14'
    {...props}
  >
    <path
      stroke={props.color || '#6084FF'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.2}
      d='M8.815 4.343V2.33M10.826 2.331H8.814M8.984 2.736a4.69 4.69 0 1 1-6.651 4.906M6.218 2.331a.03.03 0 1 1-.058 0 .03.03 0 0 1 .058 0M4.144 3.11a.03.03 0 1 1-.058-.001.03.03 0 0 1 .058 0M2.596 4.924a.03.03 0 1 1-.058 0 .03.03 0 0 1 .058 0'
    />
  </svg>
)
export default RestoreSvg
