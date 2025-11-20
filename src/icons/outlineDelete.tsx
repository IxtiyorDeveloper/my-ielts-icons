import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width || 18}
      height={props.height || 18}
      viewBox='0 0 18 18'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M6.89 2.924a.169.169 0 00-.169.169v1.011h4.556V3.093a.169.169 0 00-.168-.169h-4.22zm5.737 1.18V3.093c0-.839-.68-1.519-1.518-1.519h-4.22c-.838 0-1.518.68-1.518 1.519v1.011H3.937a.676.676 0 00-.076.005h-.862a.675.675 0 000 1.35h.313l.676 8.783a2.362 2.362 0 002.355 2.181h5.313c1.234 0 2.26-.95 2.355-2.181l.676-8.783h.312a.675.675 0 100-1.35h-.86a.677.677 0 00-.077-.005h-1.435zM4.667 5.46l.667 8.68c.04.527.48.934 1.01.934h5.311c.53 0 .97-.407 1.01-.935l.668-8.68H4.666zm2.856 2.025c.372 0 .675.303.675.675v4.22a.675.675 0 11-1.35 0v-4.22c0-.372.302-.675.675-.675zm2.953 0c.373 0 .675.303.675.675v4.22a.675.675 0 11-1.35 0v-4.22c0-.372.302-.675.675-.675z'
        fill={props.color || '#E92857'}
      />
    </svg>
  )
}

export default SvgComponent
