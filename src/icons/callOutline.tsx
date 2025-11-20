import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width ?? 34}
      height={props.height ?? 34}
      viewBox='0 0 34 34'
      fill='none'
      {...props}
    >
      <path
        clipRule='evenodd'
        d='M16.047 17.955a10.528 10.528 0 01-2.198-3.174.624.624 0 01.138-.69l.683-.68c.559-.56.559-1.35.07-1.84l-.978-.977a1.666 1.666 0 00-2.357 0l-.543.543c-.617.617-.875 1.508-.708 2.392.412 2.177 1.677 4.561 3.717 6.602 2.041 2.04 4.425 3.306 6.603 3.718.883.166 1.774-.091 2.392-.709l.542-.542c.65-.651.65-1.706 0-2.357l-.978-.977a1.25 1.25 0 00-1.767 0l-.753.753a.624.624 0 01-.689.138 10.55 10.55 0 01-3.174-2.2z'
        stroke={props.color ?? '#fff'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
