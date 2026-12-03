import useReveal from '../hooks/useReveal.js'

export default function Reveal({ children, className = '', as: Tag = 'div', delay = 0 }) {
  const [ref, shown] = useReveal()
  return (
    <Tag ref={ref} style={{ '--d': `${delay}ms` }} className={`reveal ${shown ? 'in' : ''} ${className}`}>
      {children}
    </Tag>
  )
}
