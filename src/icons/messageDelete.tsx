import * as React from 'react'

const SVGComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    width={props.width || 24}
    height={props.height || 24}
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M8 5H4a1 1 0 000 2h1v12a3 3 0 003 3h8a3 3 0 003-3V7h1a1 1 0 100-2h-4a3 3 0 00-3-3h-2a2.996 2.996 0 00-2.772 1.852C8.078 4.216 8 4.606 8 5zm5 5v7a1 1 0 002 0v-7a1 1 0 00-2 0zm-4 0v7a1 1 0 102 0v-7a1 1 0 00-2 0zm5-5a1 1 0 00-1-1h-2a.998.998 0 00-1 1h4z'
      fill={props.color ?? 'var(--content-button-secondary)'}
    />
  </svg>
)
export default SVGComponent
