import * as React from 'react'
import { textColors } from '../styles/theme'
import { IIconProps } from 'types'

const ArrowSelect180Svg = (props: IIconProps) => (
  <svg
    width={props.width || 18}
    height={props.height || 18}
    fill='none'
    viewBox='0 0 18 18'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M6.75 11.835a.5.5 0 0 0 .804.397l4.132-3.161a.5.5 0 0 0 0-.794L7.554 5.115a.5.5 0 0 0-.804.397v6.324Z'
      fill={props.color ?? textColors.yourShadow}
    />
  </svg>
)

export default ArrowSelect180Svg
