import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M11.472 4.217a5.967 5.967 0 00-6.713 2.93.7.7 0 01-1.23-.67A7.367 7.367 0 0117.367 10a.7.7 0 01-1.4 0c0-2.729-1.85-5.11-4.495-5.783zM3.333 9.3a.7.7 0 01.7.7 5.967 5.967 0 0011.208 2.853.7.7 0 011.23.67A7.367 7.367 0 012.633 10a.7.7 0 01.7-.7z'
        fill={props.color || '#23262F'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M3.76 3.116a.75.75 0 01.75.75v2.196h2.196a.75.75 0 010 1.5H3.76a.75.75 0 01-.75-.75V3.866a.75.75 0 01.75-.75zM12.544 13.188a.75.75 0 01.75-.75h2.946a.75.75 0 01.75.75v2.946a.75.75 0 01-1.5 0v-2.197h-2.196a.75.75 0 01-.75-.75z'
        fill={props.color || '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
