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
        d='M11.63 15.636H8.361a.932.932 0 000 1.864h3.268a.932.932 0 000-1.864zm2.276-8.052a.267.267 0 00-.268.268v1.594a3.638 3.638 0 01-4.566 3.514 3.64 3.64 0 01-2.703-3.514V7.852a.268.268 0 00-.536 0v1.594a4.175 4.175 0 002.917 3.978V15.1h2.51v-1.676a4.18 4.18 0 002.914-3.978V7.852a.269.269 0 00-.268-.268z'
        fill={props.color || '#fff'}
      />
      <path
        d='M10.004 12.327a2.683 2.683 0 002.679-2.678v-4.47a2.678 2.678 0 00-5.357 0v4.47a2.683 2.683 0 002.678 2.678z'
        fill={props.color || '#fff'}
      />
    </svg>
  )
}

export default SvgComponent
