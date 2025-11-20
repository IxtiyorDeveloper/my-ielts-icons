import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M16.78 3.3a.75.75 0 010 1.06L4.28 16.868a.75.75 0 11-1.06-1.06L15.72 3.3a.75.75 0 011.06 0zM9.051 14.367c1.65 1.259 3.418 2.064 5.07 2.376.883.167 1.773-.09 2.39-.708l.543-.543c.651-.65.651-1.706 0-2.357l-.977-.978a1.25 1.25 0 00-1.768 0l-.752.754a.624.624 0 01-.69.138 10.11 10.11 0 01-1.602-.895'
        fill={props.color || '#23262F'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M9.473 10.61c-.861-.913-1.53-1.916-1.979-2.934a.624.624 0 01.139-.689l.682-.682c.56-.56.56-1.35.07-1.838l-.977-.979a1.666 1.666 0 00-2.356 0l-.544.544c-.617.617-.875 1.508-.708 2.391.396 2.095 1.59 4.378 3.496 6.366'
        fill={props.color || '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
