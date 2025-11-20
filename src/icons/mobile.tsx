import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        d='M14.421 2H5.58C4.707 2 4 2.747 4 3.667v12.666C4 17.253 4.707 18 5.579 18h8.842c.872 0 1.579-.747 1.579-1.667V3.667C16 2.747 15.293 2 14.421 2zM10 17.333c-.524 0-1-.446-1-1 0-.553.476-1 1-1s1 .447 1 1c0 .554-.476 1-1 1zm4.737-2.666H5.263V4h9.474v10.667z'
        fill={props.color || '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
