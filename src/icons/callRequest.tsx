import * as React from 'react'
import { IIconProps } from 'types'

const CallRequestSvg = (props: IIconProps) => (
  <svg
    width={props.width ?? 22}
    height={props.height ?? 22}
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 22 22'
    {...props}
  >
    <path
      clipRule='evenodd'
      d='M9.286 12.713A11.58 11.58 0 0 1 6.868 9.22a.688.688 0 0 1 .152-.758l.751-.75c.615-.616.615-1.486.078-2.023L6.774 4.615a1.833 1.833 0 0 0-2.593 0l-.597.597c-.68.68-.963 1.659-.78 2.63.453 2.396 1.845 5.019 4.09 7.263 2.245 2.245 4.867 3.637 7.263 4.09.971.183 1.951-.1 2.63-.78l.597-.596a1.833 1.833 0 0 0 0-2.593l-1.075-1.075a1.374 1.374 0 0 0-1.944 0l-.828.829a.686.686 0 0 1-.758.152 11.622 11.622 0 0 1-3.493-2.42Z'
      stroke={props.color || '#353945'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M16.608 6.414h-1.375V5.04'
      stroke={props.color || '#353945'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M18.175 3.824a3.667 3.667 0 1 1-5.185 5.185 3.667 3.667 0 0 1 5.185-5.185'
      stroke={props.color || '#353945'}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default CallRequestSvg
