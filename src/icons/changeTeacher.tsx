import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 18}
      height={props.height ?? 18}
      viewBox='0 0 18 18'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M7.143 8.941v1.744c0 .383.216.734.56.905l.39.196c.57.285 1.241.285 1.811 0l.392-.196c.343-.171.56-.521.56-.905V8.941M13.444 2.996h-1.376v1.375M9 15.42a6.413 6.413 0 003.068-12.049M5.932 13.633v1.375H4.557'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth={1.2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M5.934 14.635a6.41 6.41 0 01-1.47-10.17v0a6.396 6.396 0 014.538-1.883'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth={1.2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        clipRule='evenodd'
        d='M5.935 8.337L8.25 9.493c.474.237 1.031.237 1.505 0l2.313-1.156a.56.56 0 000-1.003L9.75 6.178a1.68 1.68 0 00-1.504 0l-2.31 1.156a.56.56 0 000 1.003v0z'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth={1.2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M12.373 7.836v1.35'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth={1.2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
