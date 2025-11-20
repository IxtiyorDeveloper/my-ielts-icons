import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width || 16}
      height={props.height || 16}
      viewBox='0 0 16 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M8.05 7.846A2.923 2.923 0 108.05 2a2.923 2.923 0 000 5.846zm0-4.923a2 2 0 110 4 2 2 0 010-4zm5.21 8.35l-.079-.179a3.702 3.702 0 00-3.36-2.325H6.284a3.7 3.7 0 00-3.36 2.325l-.086.192a2.046 2.046 0 00.15 1.921A1.673 1.673 0 004.4 14h7.294a1.678 1.678 0 001.415-.795 2.056 2.056 0 00.152-1.931zm-.922 1.428a.774.774 0 01-.643.376H4.4a.767.767 0 01-.638-.374 1.107 1.107 0 01-.08-1.046l.086-.192a2.792 2.792 0 012.516-1.773H9.82a2.792 2.792 0 012.515 1.775l.08.18a1.121 1.121 0 01-.08 1.054h.002z'
        fill={props.color || '#777E90'}
      />
    </svg>
  )
}

export default SvgComponent
