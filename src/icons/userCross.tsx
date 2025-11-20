import * as React from 'react'

function SvgComponent(props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M14.088 2.422a.7.7 0 01.99 0l2.5 2.5a.7.7 0 11-.99.99l-2.5-2.5a.7.7 0 010-.99zM8.157 11.383h3.686c1.106 0 2.107.657 2.549 1.67a.7.7 0 11-1.284.56 1.382 1.382 0 00-1.265-.83H8.158c-.55 0-1.047.326-1.266.83a.7.7 0 11-1.284-.56 2.782 2.782 0 012.55-1.67zM10 6.533A1.383 1.383 0 1010 9.3a1.383 1.383 0 000-2.767zM7.217 7.917a2.783 2.783 0 115.566 0 2.783 2.783 0 01-5.566 0z'
        fill={props.color ?? '#23262F'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M17.578 2.422a.7.7 0 010 .99l-2.5 2.5a.7.7 0 11-.99-.99l2.5-2.5a.7.7 0 01.99 0z'
        fill={props.color ?? '#23262F'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M7.5 3.2a4.3 4.3 0 00-4.3 4.3v5a4.3 4.3 0 004.3 4.3h5a4.3 4.3 0 004.3-4.3V9.167a.7.7 0 111.4 0V12.5a5.7 5.7 0 01-5.7 5.7h-5a5.7 5.7 0 01-5.7-5.7v-5a5.7 5.7 0 015.7-5.7h3.333a.7.7 0 110 1.4H7.5z'
        fill={props.color ?? '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
