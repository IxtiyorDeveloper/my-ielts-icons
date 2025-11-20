import * as React from 'react'
import { IIconProps } from '../types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        d='M15.4 1A3.6 3.6 0 0119 4.6v10.8a3.6 3.6 0 01-3.6 3.6H4.6A3.6 3.6 0 011 15.4V4.6A3.6 3.6 0 014.6 1h10.8zM9.139 5.5l-2.906 8.1H8.14l.624-1.847h3.039l.623 1.847h1.907l-2.901-8.1H9.139zm1.18 1.851l1.033 3.066H9.216l1.036-3.066h.066z'
        fill={props.color || '#E92857'}
      />
    </svg>
  )
}

export default SvgComponent
