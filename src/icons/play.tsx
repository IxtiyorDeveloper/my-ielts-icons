import * as React from 'react'

const SVGComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={props.width || '24'}
    height={props.height || '24'}
    viewBox='0 0 24 24'
    fill='none'
    {...props}
  >
    <path
      d='M19.0268 10.2781C20.3244 11.054 20.3244 12.946 19.0268 13.722L9.00337 19.7163C7.678 20.5089 6 19.5468 6 17.9943L6 6.00567C6 4.45318 7.678 3.49111 9.00337 4.28372L19.0268 10.2781Z'
      fill={props.color ?? 'var(--content-button-primary)'}
    />
  </svg>
)
export default SVGComponent
