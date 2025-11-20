import * as React from 'react'

const SvgComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={props.width || 16}
    height={props.height || 16}
    fill='none'
    viewBox='0 0 16 16'
    {...props}
  >
    <path
      stroke={props.color || '#F0C60E'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='M14.003 8h-2.001'
    />
    <path
      stroke={props.color || '#F0C60E'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='M1.996 8h2'
      opacity={0.3}
    />
    <path
      stroke={props.color || '#F0C60E'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='M8 1.996v2M8 14.003v-2.001M12.245 12.245 10.83 10.83'
    />
    <path
      stroke={props.color || '#F0C60E'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='M3.756 3.756 5.17 5.17'
      opacity={0.3}
    />
    <path
      stroke={props.color || '#F0C60E'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='m10.83 5.17 1.415-1.414'
    />
    <path
      stroke={props.color || '#F0C60E'}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.5}
      d='m5.17 10.83-1.414 1.415'
      opacity={0.3}
    />
  </svg>
)
export default SvgComponent
