import * as React from 'react'
import { IIconProps } from '../types'

const SvgComponent = (props: IIconProps) => (
  <svg xmlns='http://www.w3.org/2000/svg' width={props.width ?? 24} height={props.height ?? 24} fill='none' {...props}>
    <path
      fill={props.secondColor ?? '#353945'}
      d='M20.988 8.055a1.01 1.01 0 0 0-.718.28l-3.282 3.282-1.281-1.281a1.029 1.029 0 0 0-1.437 0 1.028 1.028 0 0 0 0 1.438l2 2c.39.39 1.047.39 1.437 0l4-4a1.028 1.028 0 0 0 0-1.438 1.013 1.013 0 0 0-.72-.281Z'
    />
    <path
      fill={props.color ?? '#777E91'}
      d='M8.5 2.93a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM5.062 13.274C3.228 14.03 2 15.886 2 17.93v2a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-2c0-1.996-1.235-3.806-3.062-4.594a1.021 1.021 0 0 0-.813 0c-.885.397-1.747.594-2.625.594-.875 0-1.74-.208-2.656-.625a.965.965 0 0 0-.782-.031Z'
    />
  </svg>
)
export default SvgComponent
