import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 16}
      height={props.height ?? 16}
      viewBox='0 0 16 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M6.754 9.245a8.423 8.423 0 01-1.759-2.54.5.5 0 01.11-.551l.547-.546c.447-.447.447-1.08.056-1.47l-.782-.783a1.333 1.333 0 00-1.885 0l-.435.434c-.494.494-.7 1.207-.566 1.914.329 1.742 1.341 3.649 2.974 5.282 1.632 1.632 3.54 2.644 5.282 2.974.706.133 1.419-.073 1.913-.567l.434-.434c.52-.52.52-1.365 0-1.885l-.782-.782a1 1 0 00-1.414 0l-.602.602a.499.499 0 01-.551.111 8.452 8.452 0 01-2.54-1.76z'
        fill={props.color ?? '#6084FF'}
        stroke={props.color ?? '#6084FF'}
        strokeWidth={0.2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M10 2v4h4M14 2l-4 4'
        stroke={props.color ?? '#6084FF'}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
