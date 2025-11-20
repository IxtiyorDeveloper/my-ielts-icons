import * as React from 'react'

const SVGComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    width={props.width || 12}
    height={props.height || 10}
    viewBox='0 0 12 10'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M1.83464 0C0.914161 0 0.167969 0.639593 0.167969 1.42857V8.57143C0.167969 9.36041 0.914161 10 1.83464 10H3.5013C4.42178 10 5.16797 9.36041 5.16797 8.57143V1.42857C5.16797 0.639593 4.42178 0 3.5013 0H1.83464Z'
      fill={props.color || '#303437'}
    />
    <path
      d='M8.5013 0C7.58083 0 6.83464 0.639593 6.83464 1.42857V8.57143C6.83464 9.36041 7.58083 10 8.5013 10H10.168C11.0884 10 11.8346 9.36041 11.8346 8.57143V1.42857C11.8346 0.639593 11.0884 0 10.168 0H8.5013Z'
      fill={props.color || '#303437'}
    />
  </svg>
)
export default SVGComponent
