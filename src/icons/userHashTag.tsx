import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        d='M12.2 7.395a2.201 2.201 0 10-4.402 0 2.201 2.201 0 004.402 0zm1.5 0a3.701 3.701 0 11-7.402 0 3.701 3.701 0 017.402 0zM3.694 15.556a3.875 3.875 0 013.875-3.875h1.794a.75.75 0 010 1.5H7.569a2.375 2.375 0 00-2.375 2.375.75.75 0 01-1.5 0zM12.625 16.25v-4.167a.5.5 0 011 0v4.167a.5.5 0 01-1 0zM14.708 16.25v-4.167a.5.5 0 011 0v4.167a.5.5 0 01-1 0z'
        fill={props.color || '#23262F'}
      />
      <path
        d='M16.25 14.708a.5.5 0 010 1h-4.167a.5.5 0 010-1h4.167zM16.25 12.625a.5.5 0 010 1h-4.167a.5.5 0 010-1h4.167z'
        fill={props.color || '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
