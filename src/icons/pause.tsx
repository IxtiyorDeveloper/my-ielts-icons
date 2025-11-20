import * as React from 'react'

const SVGComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    width={props.width || '24'}
    height={props.height || '24'}
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M9.66667 18.3333H7.66667C7.3 18.3333 7 18.0333 7 17.6667V5.66667C7 5.3 7.3 5 7.66667 5H9.66667C10.0333 5 10.3333 5.3 10.3333 5.66667V17.6667C10.3333 18.0333 10.0333 18.3333 9.66667 18.3333ZM16.3333 18.3333H14.3333C13.9667 18.3333 13.6667 18.0333 13.6667 17.6667V5.66667C13.6667 5.3 13.9667 5 14.3333 5H16.3333C16.7 5 17 5.3 17 5.66667V17.6667C17 18.0333 16.7 18.3333 16.3333 18.3333Z'
      fill={props.color ?? 'var(--content-button-primary)'}
    />
  </svg>
)
export default SVGComponent
