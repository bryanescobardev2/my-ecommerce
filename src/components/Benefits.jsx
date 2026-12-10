import { benefits } from '../data'
import Icon from './Icon'

function Benefits() {
  return (
    <section id="beneficios" className="section">
      <div className="container benefits">
        {benefits.map((benefit) => (
          <div key={benefit.title} className="benefit">
            <span className="benefit__icon">
              <Icon name={benefit.icon} size={26} />
            </span>
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Benefits
