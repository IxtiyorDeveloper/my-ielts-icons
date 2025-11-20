import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 20}
      height={props.height ?? 20}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M5 3.125h-.625v-1.25a.625.625 0 00-1.25 0v1.25H2.5a1.25 1.25 0 00-1.25 1.25v1.25a1.25 1.25 0 001.25 1.25h.625v11.25a.625.625 0 101.25 0V6.875H5a1.25 1.25 0 001.25-1.25v-1.25A1.25 1.25 0 005 3.125zm-2.5 2.5v-1.25H5v1.25H2.5zm15-2.5h-.625v-1.25a.625.625 0 10-1.25 0v1.25H15a1.25 1.25 0 00-1.25 1.25v1.25A1.25 1.25 0 0015 6.875h.625v11.25a.624.624 0 101.25 0V6.875h.625a1.25 1.25 0 001.25-1.25v-1.25a1.25 1.25 0 00-1.25-1.25zm-2.5 2.5v-1.25h2.5v1.25H15zm-3.75 2.5h-.625v-6.25a.625.625 0 10-1.25 0v6.25H8.75a1.25 1.25 0 00-1.25 1.25v1.25a1.25 1.25 0 001.25 1.25h.625v6.25a.625.625 0 101.25 0v-6.25h.625a1.25 1.25 0 001.25-1.25v-1.25a1.25 1.25 0 00-1.25-1.25zm-2.5 2.5v-1.25h2.5v1.25h-2.5z'
        fill={props.color ?? '#B1B5C4'}
      />
    </svg>
  )
}

export default SvgComponent
