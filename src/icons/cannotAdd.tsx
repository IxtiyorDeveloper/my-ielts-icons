import * as React from 'react'
import { IIconProps } from 'types'

function CanNotAddSvg(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 34}
      height={props.height ?? 34}
      viewBox='0 0 34 34'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <circle cx={17} cy={17} r={17} fill='#FF5247' />
      <path
        d='M18.416 16.998l4.315-4.305a1.008 1.008 0 10-1.425-1.425l-4.305 4.315-4.305-4.315a1.008 1.008 0 00-1.425 1.425l4.315 4.305-4.315 4.304a1.004 1.004 0 000 1.425 1.003 1.003 0 001.425 0l4.305-4.314 4.305 4.314a1.003 1.003 0 001.425 0 1.003 1.003 0 000-1.425l-4.315-4.304z'
        fill='#FCFCFD'
      />
    </svg>
  )
}

export default CanNotAddSvg
