import * as React from 'react'
import { IIconProps } from 'types'

const SvgComponent = (props: IIconProps) => (
  <svg xmlns='http://www.w3.org/2000/svg' width={props.width ?? 20} height={props.height ?? 20} fill='none' {...props}>
    <path
      stroke={props.color ?? '#777E91'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='m11.566 6.98-4.572 4.572a1.763 1.763 0 0 0 0 2.493v0a1.763 1.763 0 0 0 2.493 0l6.027-6.026a3.233 3.233 0 0 0 0-4.572v0a3.232 3.232 0 0 0-4.572 0L4.916 9.474a4.702 4.702 0 0 0 0 6.65v0a4.702 4.702 0 0 0 6.65 0l3.657-3.658'
    />
  </svg>
)
export default SvgComponent
