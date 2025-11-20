import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width ?? 24}
      height={props.height ?? 24}
      viewBox='0 0 24 24'
      fill='none'
      {...props}
    >
      <g clipPath='url(#clip0_9563_227768)'>
        <path d='M12 0C5.383 0 0 5.383 0 12s5.383 12 12 12 12-5.383 12-12S18.617 0 12 0z' fill='#E92857' />
        <path
          d='M16.419 15.006a1 1 0 11-1.415 1.414L12 13.415l-3.005 3.006a.999.999 0 11-1.414-1.415l3.005-3.005L7.58 8.996a1 1 0 111.414-1.414L12 10.587l3.005-3.005a1 1 0 111.415 1.414l-3.006 3.005 3.006 3.005z'
          fill='#FAFAFA'
        />
      </g>
      <defs>
        <clipPath id='clip0_9563_227768'>
          <path fill='#fff' d='M0 0H24V24H0z' />
        </clipPath>
      </defs>
    </svg>
  )
}

export default SvgComponent
