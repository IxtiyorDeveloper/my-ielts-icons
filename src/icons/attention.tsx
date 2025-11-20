import * as React from 'react'
import { IIconProps } from 'types'

const AttentionSvg = (props: IIconProps) => (
  <svg
    width={props.width ?? 34}
    height={props.height ?? 34}
    viewBox='0 0 34 34'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <circle cx={17} cy={17} r={17} fill={props.color ?? '#E92857'} />
    <path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M19.22 10.933c-.913-1.827-3.521-1.827-4.434 0L9.83 20.85c-.824 1.649.374 3.588 2.217 3.588h9.912c1.843 0 3.041-1.94 2.218-3.588l-4.956-9.916zm-3.043 3.587a.826.826 0 111.652 0v3.306a.826.826 0 01-1.652 0V14.52zm0 5.785a.826.826 0 111.652 0 .826.826 0 01-1.652 0z'
      fill={props.bgColor ?? '#FCFCFD'}
    />
  </svg>
)

export default AttentionSvg
