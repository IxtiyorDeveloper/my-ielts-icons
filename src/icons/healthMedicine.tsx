import * as React from 'react'
import { IIconProps } from 'types'

function HealthMedicineSvg(props: IIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.width || 16}
      height={props.height || 16}
      fill='none'
      viewBox='0 0 16 16'
      {...props}
    >
      <path
        stroke={props.color || '#323232'}
        strokeLinecap='round'
        strokeLinejoin='round'
        d='M4.998 1.998v2M11 1.998v2'
      />
      <path
        stroke={props.color || '#323232'}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.2}
        d='M7.333 14.003H3.998a2 2 0 0 1-2-2.001V4.999a2 2 0 0 1 2-2h8.004a2 2 0 0 1 2 2v1M7.665 10.668H7'
      />
      <path
        stroke={props.color || '#323232'}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.2}
        d='M4.998 10.585a.083.083 0 1 0 0 .166.083.083 0 0 0 0-.166M8.666 8H6.999M4.998 7.917a.083.083 0 1 0 0 .167.083.083 0 0 0 0-.167'
      />
      <path
        stroke={props.color || '#323232'}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.2}
        d='M10 13.67v-.272a1.4 1.4 0 0 1 1.397-1.396h1.875a1.4 1.4 0 0 1 1.397 1.396v.271c0 .184-.15.334-.334.334h-4.002a.333.333 0 0 1-.333-.334Z'
        clipRule='evenodd'
      />
      <circle
        cx={12.335}
        cy={9.167}
        r={1.334}
        stroke={props.color || '#323232'}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.2}
      />
    </svg>
  )
}

export default HealthMedicineSvg
