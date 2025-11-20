import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width || 20}
      height={props.height || 20}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M13.446 2H3.036A2.038 2.038 0 001 4.035v9.123c0 .432.489.676.834.43l2.899-2.07a1.42 1.42 0 01.828-.264h6.377a2.038 2.038 0 002.035-2.036v-6.69A.528.528 0 0013.446 2zm-2.562 6.388H4.792a.527.527 0 110-1.055h6.092a.527.527 0 010 1.055zm0-2.46H4.792a.527.527 0 110-1.056h6.092a.527.527 0 010 1.055z'
        fill={props.color || '#fff'}
      />
      <path
        d='M19 8.125v9.123c0 .429-.486.677-.834.429l-2.899-2.068a1.42 1.42 0 00-.828-.265H8.062a2.038 2.038 0 01-2.035-2.036v-1h5.911a3.094 3.094 0 003.09-3.09V6.09h1.936c1.123 0 2.036.913 2.036 2.035z'
        fill={props.color || '#fff'}
      />
    </svg>
  )
}

export default SvgComponent
