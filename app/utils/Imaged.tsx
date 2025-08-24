import React from 'react'

type componentProps = {
  src?: string
  className?: string
  width?: number
  height?: number
  fill?: any
  alt?: string
  style?: any
  onClick?: () => void
}

export default function Imaged(props: componentProps) {
  return (
    <img {...props} alt="NSpare" />
  )
}
