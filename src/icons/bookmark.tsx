import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        d='M13.567 3.333H6.288C5.58 3.333 5 3.913 5 4.622v11.24c0 .306.177.595.45.724.29.129.613.097.854-.096l.016-.017 3.608-3.043 3.607 3.043.016.017a.821.821 0 00.499.177.734.734 0 00.354-.097.806.806 0 00.451-.725V4.622c0-.709-.58-1.289-1.288-1.289z'
        fill={props.color || '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
