import * as React from 'react'

const SVGComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    width={props.width || 12}
    height={props.height || 12}
    viewBox='0 0 12 12'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M10.5201 4.70854C11.4933 5.29053 11.4933 6.70947 10.5201 7.29146L3.00252 11.7872C2.0085 12.3817 0.75 11.6601 0.75 10.4957L0.75 1.50425C0.75 0.339881 2.0085 -0.381667 3.00252 0.21279L10.5201 4.70854Z'
      fill={props.color || '#090A0A'}
    />
  </svg>
)
export default SVGComponent
