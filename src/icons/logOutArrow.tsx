import * as React from 'react'

function SvgComponent(props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M15.617 3.2l-9.145 2a.985.985 0 00-.792.965v1.448a.682.682 0 01-1.364 0V6.165a2.35 2.35 0 011.882-2.301l9.165-2.005a2.471 2.471 0 012.822 2.477v11.5a2.35 2.35 0 01-2.747 2.316l-9.17-1.578a2.35 2.35 0 01-1.952-2.316v-1.781a.682.682 0 111.364 0v1.781c0 .48.345.891.818.973l9.17 1.577a.985.985 0 001.153-.972V4.32a1.107 1.107 0 00-1.204-1.12zM8.684 7.016a.682.682 0 01.964 0l2.502 2.5a.682.682 0 010 .965l-2.502 2.501a.682.682 0 01-.964-.964l1.337-1.337H2.497a.682.682 0 110-1.364h7.524L8.684 7.981a.682.682 0 010-.964z'
        fill={props.color ?? '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
